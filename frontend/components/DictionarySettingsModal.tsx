import React, { useState, useEffect } from 'react';
import { X, BookOpen, SlidersHorizontal, GitMerge, Puzzle, RotateCcw, Check } from 'lucide-react';
import { SentimentConfig, TextMiningRuleConfig } from '../types';
import { DEFAULT_SENTIMENT_CONFIG, DEFAULT_MINING_RULES } from '../utils/tokenizer';

interface DictionarySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sentimentConfig: SentimentConfig;
  miningRules: TextMiningRuleConfig;
  onApply: (sentimentConfig: SentimentConfig, miningRules: TextMiningRuleConfig) => void;
}

type ModalSubTab = 'sentiment' | 'synonyms' | 'compounds';

export const DictionarySettingsModal: React.FC<DictionarySettingsModalProps> = ({
  isOpen,
  onClose,
  sentimentConfig,
  miningRules,
  onApply,
}) => {
  const [subTab, setSubTab] = useState<ModalSubTab>('sentiment');
  const [draftSentiment, setDraftSentiment] = useState<SentimentConfig>(sentimentConfig);
  const [draftRules, setDraftRules] = useState<TextMiningRuleConfig>(miningRules);

  useEffect(() => {
    if (isOpen) {
      setDraftSentiment({ ...sentimentConfig });
      setDraftRules({ ...miningRules });
    }
  }, [isOpen, sentimentConfig, miningRules]);

  if (!isOpen) return null;

  const handleReset = () => {
    setDraftSentiment({ ...DEFAULT_SENTIMENT_CONFIG });
    setDraftRules({ ...DEFAULT_MINING_RULES });
  };

  const handleApply = () => {
    onApply(draftSentiment, draftRules);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200">
        {/* ヘッダー */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">ユーザー辞書・判定ルール設定</h2>
              <p className="text-xs text-slate-500">感情極性辞書・判定閾値・同義語名寄せ・複合語保護をカスタマイズします</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* サブタブ */}
        <div className="px-5 pt-2 border-b border-slate-200 flex gap-1 bg-slate-50/70 text-xs font-medium overflow-x-auto">
          <button
            type="button"
            onClick={() => setSubTab('sentiment')}
            className={`px-3.5 py-2.5 border-b-2 flex items-center gap-1.5 transition whitespace-nowrap ${
              subTab === 'sentiment'
                ? 'border-indigo-600 text-indigo-600 font-bold bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            ポジネガ極性辞書・閾値
          </button>
          <button
            type="button"
            onClick={() => setSubTab('synonyms')}
            className={`px-3.5 py-2.5 border-b-2 flex items-center gap-1.5 transition whitespace-nowrap ${
              subTab === 'synonyms'
                ? 'border-indigo-600 text-indigo-600 font-bold bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5" />
            同義語・表記ゆれ統一
          </button>
          <button
            type="button"
            onClick={() => setSubTab('compounds')}
            className={`px-3.5 py-2.5 border-b-2 flex items-center gap-1.5 transition whitespace-nowrap ${
              subTab === 'compounds'
                ? 'border-indigo-600 text-indigo-600 font-bold bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Puzzle className="w-3.5 h-3.5" />
            複合語・専門用語（分割防止）
          </button>
        </div>

        {/* ボディ */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700 flex-1">
          {subTab === 'sentiment' && (
            <div className="space-y-5">
              {/* 閾値・オプション */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ポジティブ判定閾値（以上）
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={draftSentiment.positiveThreshold}
                    onChange={(e) =>
                      setDraftSentiment((prev) => ({
                        ...prev,
                        positiveThreshold: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">初期値: 0.8（スコアがこの値以上でポジティブ）</p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ネガティブ判定閾値（以下）
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={draftSentiment.negativeThreshold}
                    onChange={(e) =>
                      setDraftSentiment((prev) => ({
                        ...prev,
                        negativeThreshold: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">初期値: -0.8（スコアがこの値以下でネガティブ）</p>
                </div>

                <label className="flex items-start gap-2 cursor-pointer sm:col-span-2 pt-1">
                  <input
                    type="checkbox"
                    checked={draftSentiment.enableNegation}
                    onChange={(e) =>
                      setDraftSentiment((prev) => ({
                        ...prev,
                        enableNegation: e.target.checked,
                      }))
                    }
                    className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>
                    <span className="font-semibold text-slate-800 block">直後の否定語によるスコア反転を有効にする</span>
                    <span className="text-[11px] text-slate-500">
                      「便利ではない」「満足していない」のように直後に否定語が続く場合、スコアを反転（× -0.8）します。
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-2 cursor-pointer sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={draftSentiment.useDefaultDict}
                    onChange={(e) =>
                      setDraftSentiment((prev) => ({
                        ...prev,
                        useDefaultDict: e.target.checked,
                      }))
                    }
                    className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>
                    <span className="font-semibold text-slate-800 block">標準内蔵辞書をベースに使用する</span>
                    <span className="text-[11px] text-slate-500">
                      OFFにすると内蔵の極性辞書および定型フレーズ加減点を無効化し、下のユーザー辞書のみで判定します。
                    </span>
                  </span>
                </label>
              </div>

              {/* カスタムポジティブ辞書 */}
              <div>
                <label className="block font-semibold text-emerald-800 mb-1">
                  カスタム・ポジティブ語句（カンマまたは改行区切り）
                </label>
                <p className="text-[11px] text-slate-500 mb-2">
                  <code>単語:重み</code> 形式で指定します（重み省略時は <code>+2</code>、マイナス符号を付けても自動で正の値に補正されます）。
                </p>
                <textarea
                  rows={4}
                  value={draftSentiment.customPositiveWords}
                  onChange={(e) =>
                    setDraftSentiment((prev) => ({
                      ...prev,
                      customPositiveWords: e.target.value,
                    }))
                  }
                  placeholder="例: 使いやすい:2, 分かりやすい:2, 助かる:2, サクサク:2.5"
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* カスタムネガティブ辞書 */}
              <div>
                <label className="block font-semibold text-red-800 mb-1">
                  カスタム・ネガティブ語句（カンマまたは改行区切り）
                </label>
                <p className="text-[11px] text-slate-500 mb-2">
                  <code>単語:重み</code> 形式で指定します（重み省略時は <code>-2</code>、プラス符号を付けても自動で負の値に補正されます）。
                </p>
                <textarea
                  rows={4}
                  value={draftSentiment.customNegativeWords}
                  onChange={(e) =>
                    setDraftSentiment((prev) => ({
                      ...prev,
                      customNegativeWords: e.target.value,
                    }))
                  }
                  placeholder="例: 使いづらい:-2.5, 分かりづらい:-2, 重い:-1.5, 待ち時間:-2"
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>
          )}

          {subTab === 'synonyms' && (
            <div className="space-y-4">
              <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl text-indigo-900 space-y-1.5">
                <p className="font-bold">書き方ガイド（1行1ルール）</p>
                <p className="text-[11px] text-indigo-800 leading-relaxed">
                  <code>変換元1, 変換元2 =&gt; 代表語</code> の形式で入力してください（<code>-&gt;</code>・<code>→</code>・<code>＝＞</code> も使用可能です）。<br />
                  先頭が <code>#</code> または <code>//</code> の行はコメントとして無視されます。英字は大文字・小文字を区別せず統一されます。
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  同義語・表記ゆれ統一ルール
                </label>
                <textarea
                  rows={10}
                  value={draftRules.synonymRules}
                  onChange={(e) =>
                    setDraftRules((prev) => ({
                      ...prev,
                      synonymRules: e.target.value,
                    }))
                  }
                  placeholder={"綺麗, きれい => 綺麗\nスマホ, スマートフォン => スマホ\n# コメント行は自動で無視されます\nUI, 画面構成 -> UI"}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                />
              </div>
            </div>
          )}

          {subTab === 'compounds' && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-900 space-y-1.5">
                <p className="font-bold">複合語・専門用語の分割防止</p>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  ブラウザの形態素分割で意図せず細かく分かれてしまう固有名詞・製品名・複合語を登録します。<br />
                  カンマ（<code>,</code>・<code>、</code>）または改行で区切って入力してください（2文字以上が有効）。一致区間は長い語を優先して1つの名詞トークンとして保護されます。
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  分割防止語リスト（カンマまたは改行区切り）
                </label>
                <textarea
                  rows={10}
                  value={draftRules.compoundWords}
                  onChange={(e) =>
                    setDraftRules((prev) => ({
                      ...prev,
                      compoundWords: e.target.value,
                    }))
                  }
                  placeholder={"CSVエクスポート, ダークモード, チャットボット\nカスタマーサポート\nスマホアプリ"}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                />
              </div>
            </div>
          )}
        </div>

        {/* フッター */}
        <div className="p-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/50 rounded-b-2xl">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 rounded-lg transition font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            初期値に戻す
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition"
            >
              キャンセル
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition shadow-xs"
            >
              <Check className="w-3.5 h-3.5" />
              設定を反映して再解析
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
