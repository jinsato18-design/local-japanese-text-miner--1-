import React from 'react';
import { X, HelpCircle, ShieldCheck, FileSpreadsheet, Cpu, Sparkles, BookOpen } from 'lucide-react';
import licensesText from '../../THIRD_PARTY_LICENSES.txt?raw';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-800">ツールの使い方・仕様ガイド (README)</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-600 leading-relaxed">
          {/* セキュリティ宣言 */}
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-900 text-sm">完全ローカル・外部通信ゼロ設計</p>
              <p className="text-emerald-700 mt-1">
                本ツールはブラウザ内部のJavaScriptエンジンのみで形態素解析と感情判定を実行します。個人情報や社内機密を含むアンケートも外部サーバーに送信されることはありません。
              </p>
            </div>
          </div>

          {/* 取り扱いデータ規模 */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-indigo-600" />
              取り扱いデータ規模と性能
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-600 ml-1">
              <li><strong>件数想定</strong>: 1,000件 〜 10,000件程度</li>
              <li><strong>文字数想定</strong>: 1回答あたり 最大1,000文字程度</li>
              <li><strong>処理方式</strong>: Web標準の <code>Intl.Segmenter</code> を活用したノンブロッキング・バッチ処理</li>
            </ul>
          </div>

          {/* Windows起動方法 */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              WindowsでのGUI起動方法
            </h3>
            <p className="text-slate-600 ml-1">
              コマンド操作なしで簡単に起動するには、プロジェクトフォルダ内の <code>start.bat</code> をダブルクリックしてください。自動的にブラウザが開きます。<br/>
              単一HTMLファイルとして配布したい場合は、<code>npm run build</code> を実行すると <code>frontend/dist/index.html</code> にすべてがまとめられます。
            </p>
          </div>

          {/* 取り込みCSVフォーマット */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
              CSVファイルの取り込み仕様
            </h3>
            <p className="mb-2">ヘッダー付きのCSVファイルを読み込むと「列マッピング設定」画面が表示されます。以下の列を自由に割り当て可能です：</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600 ml-1 mb-2">
              <li><strong>自由記述</strong>: 複数列を選択可能です。</li>
              <li><strong>属性・セグメント</strong>: 年代、契約プラン、性別などのカテゴリ軸（複数可）。</li>
              <li><strong>数値スコア</strong>: 満足度やNPSなどの数値軸（複数可）。</li>
            </ul>
            <div className="bg-slate-800 text-slate-200 p-3 rounded-lg font-mono text-[11px] overflow-x-auto">
              回答ID,Q1_良い点,Q2_不満な点,年代,契約プラン,総合満足度<br />
              001,"使いやすい","特になし","30代","スタンダード",5<br />
              002,"普通","夕方に重くなる","40代","無料プラン",2
            </div>
          </div>

          {/* 各機能の操作方法 */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              主要機能と操作テクニック
            </h3>
            <div className="space-y-2.5">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">設問切り替え・グローバルフィルタ</span>
                <p className="text-slate-500 mt-0.5">複数の自由記述を取り込んだ場合、上部のドロップダウンで解析対象をワンクリックで切り替えられます。また、属性（年代・プランなど）で全体のデータを絞り込むことができ、全タブが連動して更新されます。</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">セグメント比較・2軸クロス集計</span>
                <p className="text-slate-500 mt-0.5">「感情・満足度分析」タブでは、属性同士を掛け合わせた2軸クロス集計グラフが描画されます。「セグメント比較」タブでは各属性の特徴語ランキングを横並びで比較可能です。</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">設定プロファイルの保存・復元</span>
                <p className="text-slate-500 mt-0.5">右上のボタンから、列マッピング設定や除外語などのパラメータを <code>.json</code> 形式で保存できます。次回のCSV読み込み前にこのプロファイルを読み込むと、設定が自動で復元されます。</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">単語クリックから原文へ (ドリルダウン)</span>
                <p className="text-slate-500 mt-0.5">ワードクラウド、共起ネットワーク、頻度ランキングの各単語をクリックすると、その単語を含む回答原文一覧に瞬時にジャンプします。</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">グラフ・図解の画像保存 (PNG / SVG)</span>
                <p className="text-slate-500 mt-0.5">各グラフ右上の「PNG保存」ボタンから、報告書やスライドにそのまま貼り付けられる白背景の高解像度画像を出力できます。共起ネットワーク等はSVG形式のベクター保存にも対応しています。</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">対象外ワード（ストップワード）の柔軟な指定</span>
                <p className="text-slate-500 mt-0.5">
                  画面上部の入力欄から、除外したい語句をカンマ区切りで指定できます。<br/>
                  完全一致だけでなく、<code>*ます</code> や <code>～ます</code> のようなワイルドカード指定にも対応しています。
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">ユーザー辞書・感情判定カスタマイズ</span>
                <p className="text-slate-500 mt-0.5">
                  ヘッダーの「辞書・判定設定」から極性辞書・閾値・同義語・複合語をカスタマイズできます。詳細な書き方や実践手順は下の専用セクションをご参照ください。
                </p>
              </div>
            </div>
          </div>

          {/* ユーザー辞書・判定ルール設定の詳細ガイド */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              ユーザー辞書・判定ルール設定の詳しい使い方
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50/70 rounded-lg border border-indigo-200 text-indigo-950 space-y-1">
                <span className="font-bold block">基本操作・保存・リセット</span>
                <p className="text-indigo-900/80">
                  ヘッダー右上の「<strong>辞書・判定設定</strong>」ボタンから3つの設定タブを編集し、「<strong>設定を反映して再解析</strong>」を押すと全データに対して即座に再解析を実行します。<br/>
                  設定内容はブラウザ（<code>localStorage</code>）に自動保存されるほか、ヘッダーの「<strong>設定保存</strong>」「<strong>設定読込</strong>」で <code>.json</code> ファイルとして共有・復元できます。初期状態に戻したい場合はモーダル内の「<strong>初期値に戻す</strong>」または画面上部の「<strong>設定を初期化</strong>」を使用してください。
                </p>
              </div>

              {/* 1. ポジネガ極性辞書・閾値 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">1. ポジネガ極性辞書・閾値</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600 ml-1">
                  <li>
                    <strong>判定閾値（初期値: ポジティブ 0.8 / ネガティブ -0.8）</strong>:
                    各単語の重み合計（＋定型フレーズ加減点）がポジティブ閾値<strong>以上</strong>で「ポジティブ」、ネガティブ閾値<strong>以下</strong>で「ネガティブ」、その間が「中立」になります。厳しい基準にしたい場合は <code>1.5</code> / <code>-1.5</code>、細かい表現も拾いたい場合は <code>0.5</code> / <code>-0.5</code> へ変更します。
                  </li>
                  <li>
                    <strong>直後の否定語によるスコア反転（初期値: ON）</strong>:
                    極性語の直後 <strong>6文字以内</strong> に否定表現（<code>ない</code>・<code>ません</code>・<code>なく</code>・<code>ず</code>・<code>ぬ</code>・<code>はない</code>・<code>がない</code>・<code>もない</code>・<code>じゃない</code>・<code>ではない</code> 等）が続くと、その語のスコアに <strong><code>-0.8</code></strong> を掛けて反転します（例：<code>便利 (+2)</code>＋<code>ではない</code> → <code>-1.6</code>）。同一文中に同じ語が複数回出ても出現位置ごとに個別判定されます。
                  </li>
                  <li>
                    <strong>標準内蔵辞書をベースに使用（初期値: ON）</strong>:
                    ON の場合は内蔵極性辞書＋定型フレーズ加減点（<code>±1.5</code>）をベースにし、カスタム入力で同じ単語の重みを上書き・追加します。OFF にすると内蔵辞書と定型フレーズ加減点を無効化し、下のユーザー辞書のみで判定します。
                  </li>
                  <li>
                    <strong>書式と自動補正</strong>:
                    カンマ（<code>,</code>・<code>、</code>）または改行区切りで <code>単語:重み</code>（全角コロン <code>：</code> 可）を入力します。重みを省略するとポジティブ欄は <code>+2</code>、ネガティブ欄は <code>-2</code> が自動設定され、符号を逆に入力した場合も自動で補正されます。
                  </li>
                </ul>
                <div className="bg-slate-800 text-slate-200 p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
                  # ポジティブ欄の例（重み省略時は +2、-2 と書いても +2 に補正）<br />
                  使いやすい:2, 分かりやすい:2, サクサク:2.5, 助かる<br />
                  <br />
                  # ネガティブ欄の例（重み省略時は -2、2 と書いても -2 に補正）<br />
                  使いづらい:-2.5, 分かりづらい:-2, 重い:-1.5, 文字化け
                </div>
              </div>

              {/* 2. 同義語・表記ゆれ統一 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">2. 同義語・表記ゆれ統一</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600 ml-1">
                  <li>
                    <strong>書式</strong>: 1行1ルールで <code>変換元1, 変換元2 =&gt; 代表語</code> の形式で記述します（<code>-&gt;</code>・<code>→</code>・<code>＝＞</code> も可、変換元は <code>,</code> / <code>、</code> 区切り）。
                  </li>
                  <li>
                    <strong>コメント・大小文字</strong>: <code>#</code> または <code>//</code> で始まる行は無視されます。英字の大文字・小文字は区別せず小文字基準で統合されます。
                  </li>
                  <li>
                    <strong>反映範囲</strong>: 頻度ランキング、ワードクラウド、共起ネットワーク、2-gram / 3-gram のすべてで代表語に合算され、極性辞書も代表語で参照できます。
                  </li>
                </ul>
                <div className="bg-slate-800 text-slate-200 p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
                  綺麗, きれい =&gt; 綺麗<br />
                  スマホ, スマートフォン, 携帯 =&gt; スマホ<br />
                  # 英語・略語の表記ゆれを統一<br />
                  UI, 画面構成 -&gt; ui<br />
                  csv出力, CSVエクスポート → csvエクスポート
                </div>
              </div>

              {/* 3. 複合語・専門用語（分割防止） */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">3. 複合語・専門用語（分割防止）</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600 ml-1">
                  <li>
                    <strong>書式と有効条件</strong>: カンマ（<code>,</code>・<code>、</code>）または改行区切りで入力します（<strong>2文字以上</strong>が有効）。
                  </li>
                  <li>
                    <strong>長い語優先・名詞保護</strong>: 形態素分割前に<strong>文字数の長い語から優先して重複なく</strong>保護し、1つの「<strong>名詞</strong>」トークンとして抽出します（例：<code>CSV</code> と <code>CSVエクスポート</code> を両方登録した場合は <code>CSVエクスポート</code> が優先）。
                  </li>
                  <li>
                    <strong>除外ルールの回避</strong>: 保護された複合語は「1文字除外」や「非自立語除外」で消えません。
                  </li>
                </ul>
                <div className="bg-slate-800 text-slate-200 p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
                  CSVエクスポート, ダークモード, チャットボット<br />
                  カスタマーサポート<br />
                  スマホアプリ
                </div>
              </div>

              {/* 実践チューニング例 */}
              <div className="p-3 bg-emerald-50/70 rounded-lg border border-emerald-200 space-y-1.5 text-emerald-950">
                <span className="font-bold block">実践チューニングのおすすめ手順（複合語 → 同義語 → 極性辞書）</span>
                <ol className="list-decimal list-inside space-y-1 text-emerald-900/90 ml-1">
                  <li><strong>複合語で分断を防ぐ</strong>：頻度表や N-gram を見て「CSV / エクスポート」のように割れている語を「複合語・専門用語」へ登録します。</li>
                  <li><strong>同義語で表記をまとめる</strong>：保護後の語も含め、<code>csv出力, CSVエクスポート =&gt; CSVエクスポート</code> のように「同義語・表記ゆれ統一」で名寄せします。</li>
                  <li><strong>極性辞書と閾値を微調整する</strong>：<code>サクサク:2.5</code> や <code>文字化け:-2.5</code> を追加し、「KWIC・原文」タブで各行の感情スコアバッジ（例: <code>ポジティブ (+2.5)</code>）を確認しながら閾値を調整します（※KWICの本文検索は原文に対する部分一致となる点にご注意ください）。</li>
                </ol>
              </div>
            </div>
          </div>

          {/* 辞書・算出基準・仕様の詳細（要点） */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              辞書・算出基準・仕様の要点
            </h3>
            <div className="space-y-2.5">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">初期設定の辞書・感情判定</span>
                <p className="text-slate-500 mt-0.5">
                  初期状態で助詞や記号などの語種、および汎用語（さん、とき、思う 等）が除外されます。感情判定はスコア合算・直後の否定反転（-0.8倍）・閾値（±0.8）により判定されます。
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">セグメント比較とスコア</span>
                <p className="text-slate-500 mt-0.5">
                  特徴語 Top 10 は他との相対比較ではなく「セグメント内出現回答数順」で抽出し、カバー率（出現回答数÷総回答数）を表示します。スコア（★）は有効回答の単純平均です。
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">仕様とデータ保持</span>
                <p className="text-slate-500 mt-0.5">
                  絞り込みは列間AND／列内ORです。共起ネットワークは上位語からJaccard上位5件のエッジを優先描画します。CSVはBOM付きUTF-8で出力され、設定は保存可能ですが<strong>元データはブラウザ終了で消去</strong>されます。
                </p>
              </div>
              <div className="p-3 bg-indigo-50/70 rounded-lg border border-indigo-200 text-indigo-950 font-medium text-center">
                ※ 辞書・ストップワードの全一覧や算出基準・仕様の詳細は、リポジトリの <code>README.md</code> をご参照ください。
              </div>
            </div>
          </div>

          {/* 利用条件・免責事項 */}
          <div>
            <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              利用条件・免責事項（オープンソースライセンス）
            </h3>
            <div className="space-y-2.5">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">データの取り扱い</span>
                <p className="text-slate-500 mt-0.5">本ツールはブラウザ内メモリでのみ動作し外部通信を行いませんが、ブラウザを閉じるとデータが消去されるため、バックアップは利用者の責任で行ってください。</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">解析精度の限界</span>
                <p className="text-slate-500 mt-0.5">Web標準の <code>Intl.Segmenter</code> や簡易辞書による形態素分割・極性判定は統計的・簡易的な処理であり、文脈や皮肉などによって意図と異なる結果になる場合があります。</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">免責事項（無保証）</span>
                <p className="text-slate-500 mt-0.5">開発者および提供者は、本ツールの正確性・完全性・動作の安定性について保証せず、利用によって生じたいかなる損害についても責任を負いません。</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800">オープンソースライセンスの表記</span>
                <p className="text-slate-500 mt-0.5 mb-2">本ツールは、React、Recharts、PapaParse、encoding-japanese などのサードパーティ製ソフトウェアを利用しています。</p>
                <details className="group">
                  <summary className="cursor-pointer text-indigo-600 hover:text-indigo-700 font-medium select-none flex items-center gap-1 text-[11px]">
                    <span>サードパーティライセンス情報を表示</span>
                  </summary>
                  <div className="mt-2 p-3 bg-white border border-slate-200 rounded text-[10px] text-slate-500 h-40 overflow-y-auto whitespace-pre-wrap font-mono">
                    {licensesText}
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg text-xs transition"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
