export interface SurveyRow {
  id: string;
  text: string;
  texts: Record<string, string>;
  attributes: Record<string, string>;
  scores: Record<string, number>;
  category?: string; // 属性 (例: 性別、年代、契約プランなど)
  score?: number;    // 評価値・満足度 (1-5等)
  date?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  sentimentScore?: number;
  wordCount?: number;
}

export interface ColumnMappingConfig {
  textCols: string[];
  attributeCols: string[];
  scoreCols: string[];
}

export interface SentimentConfig {
  positiveThreshold: number;
  negativeThreshold: number;
  enableNegation: boolean;
  useDefaultDict: boolean;
  customPositiveWords: string;
  customNegativeWords: string;
}

export interface TextMiningRuleConfig {
  synonymRules: string;
  compoundWords: string;
}

export interface AnalysisParams {
  posFilter: ('noun' | 'verb' | 'adj' | 'other')[];
  minFreq: number;
  customStopwords: string;
  cooccurrenceMinFreq: number;
  jaccardThreshold: number;
  cooccurrenceTopN?: number;
}

export interface SavedAnalysisConfig extends AnalysisParams {
  columnMapping: ColumnMappingConfig;
  excludeOptions?: ExcludeOptions;
  sentimentConfig?: SentimentConfig;
  miningRules?: TextMiningRuleConfig;
}

export type ExcludeCategory = 'particle' | 'auxiliary' | 'conjunction' | 'symbol' | 'pronoun' | 'dependent';

export interface ExcludeOptions {
  particle: boolean;
  auxiliary: boolean;
  conjunction: boolean;
  symbol: boolean;
  pronoun: boolean;
  dependent: boolean;
}

export type PosType = 'noun' | 'verb' | 'adj' | 'other';

export interface WordToken {
  word: string;
  normalized: string;
  pos: PosType;
  sentimentScore: number;
  startIndex: number;
  endIndex: number;
}

export interface WordFrequency {
  word: string;
  pos: PosType;
  count: number;
  docFrequency: number;
  sentimentAvg: number;
  scoreAvg?: number;
}

export interface CooccurrenceEdge {
  source: string;
  target: string;
  weight: number;
  jaccard: number;
}

export interface CooccurrenceNode {
  id: string;
  label: string;
  count: number;
  pos: PosType;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
}

export interface NgramFreq {
  phrase: string;
  count: number;
  words: string[];
}

export interface MiningSummary {
  totalRows: number;
  totalWords: number;
  avgLength: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  vocabSize: number;
}
