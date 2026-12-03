import path from 'path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite 8 (Rolldown) と互換性のあるカスタム単一HTML化プラグイン
function inlineSingleFilePlugin(): Plugin {
  return {
    name: 'vite-plugin-inline-single-file',
    enforce: 'post',
    generateBundle(_, bundle) {
      let cssCode = '';
      let jsCode = '';
      let htmlAsset: any = null;

      // チャンクとアセットを収集
      for (const [key, assetOrChunk] of Object.entries(bundle)) {
        if (assetOrChunk.type === 'asset' && key.endsWith('.css')) {
          cssCode += assetOrChunk.source;
          delete bundle[key];
        } else if (assetOrChunk.type === 'chunk' && key.endsWith('.js')) {
          jsCode += assetOrChunk.code;
          delete bundle[key];
        } else if (assetOrChunk.type === 'asset' && key.endsWith('.html')) {
          htmlAsset = assetOrChunk;
        }
      }

      if (htmlAsset) {
        let html = htmlAsset.source.toString();

        // 既存の <script src="..."> および <link rel="stylesheet"> などを削除
        html = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        html = html.replace(/<link\b[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>/gi, '');

        // HTMLパーサー破壊防止: jsCode内の `</script` を `<\\/script` に置換する
        // $特殊文字の誤動作を防ぐため、必ず関数を使用する
        const safeJsCode = jsCode.replace(/<\/script/gi, () => '<\\/script');

        if (cssCode) {
          // CSSが存在する場合は </head> の直前に <style> を挿入する
          html = html.replace(/<\/head>/i, () => `<style>\n${cssCode}\n</style>\n</head>`);
        }

        if (safeJsCode) {
          // #root が確実に存在した後に実行されるよう、</body> の直前にスクリプトを挿入する
          html = html.replace(/<\/body>/i, () => `<script type="module">\n${safeJsCode}\n</script>\n</body>`);
        }

        htmlAsset.source = html;
      }
    }
  };
}

export default defineConfig(() => {
    // import.meta.dirname を使用して Vite 8 の警告を回避
    const currentDir = import.meta.dirname || process.cwd();

    return {
      server: {
        open: true,
      },
      plugins: [react(), tailwindcss(), inlineSingleFilePlugin()],
      resolve: {
        alias: {
          '@': path.resolve(currentDir, '.'),
        }
      },
      build: {
        target: 'es2022',
        minify: false,
        cssCodeSplit: false,
        assetsInlineLimit: 100000000,
        rollupOptions: {
          output: {
            // inlineDynamicImports は非推奨のため、代わりに手動チャンクを1つにまとめる
            manualChunks: undefined
          }
        }
      }
    };
});
