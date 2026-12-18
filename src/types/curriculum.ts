export type GradeLevel = 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type ModuleId =
  | 'grammar'
  | 'vocabulary'
  | 'matching'
  | 'fillInBlanks'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'quiz';

export interface GradeMeta {
  grade: GradeLevel;
  title: string;
  stage: string;
  description: string;
  accentHex: string;
  accentSoft: string;
  accentText: string;
  accentBorder: string;
  buttonBg: string;
  buttonHover: string;
  iconName: string;
}

export interface UnitMeta {
  id: string; // e.g., "g2-u1"
  grade: GradeLevel;
  unitNumber: number; // 1..10
  title: string; // Official MEB English title
  titleTr: string; // Turkish subtitle
  topicFocus: string;
}

export interface GrammarFormulaPart {
  label: string;
  example: string;
  role: 'subject' | 'verb' | 'object' | 'negative' | 'aux' | 'time';
}

export interface GrammarRule {
  title: string;
  explanation: string;
  tone: 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo' | 'teal' | 'orange';
  formula?: GrammarFormulaPart[];
  examples: { en: string; tr: string }[];
  tip?: string;
}

export interface GrammarDialogueLine {
  speaker: string;
  en: string;
  tr: string;
}

export interface GrammarContent {
  summary: string;
  rules: GrammarRule[];
  dialogue: {
    title: string;
    lines: GrammarDialogueLine[];
  };
}

export interface VocabItem {
  id: string;
  en: string;
  tr: string;
  pronunciation: string;
  category: string;
  exampleEn: string;
  exampleTr: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  hint?: string;
}

export interface FillBlankItem {
  id: string;
  before: string;
  after: string;
  answer: string;
  options: string[];
  translationTr: string;
  explanationTr: string;
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationTr: string;
}

export interface ListeningOrderTask {
  id: string;
  audioText: string;
  translationTr: string;
  words: string[];
}

export interface ListeningContent {
  title: string;
  contextTr: string;
  script: string;
  scriptTr: string;
  questions: ListeningQuestion[];
  orderTask: ListeningOrderTask;
}

export interface SpeakingItem {
  id: string;
  sentence: string;
  translationTr: string;
  phoneticTip: string;
  focusWord: string;
}

export interface ReadingGlossaryWord {
  word: string;
  tr: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationTr: string;
}

export interface ReadingContent {
  title: string;
  levelLabel: string;
  paragraphs: string[];
  glossary: ReadingGlossaryWord[];
  questions: ReadingQuestion[];
}

export interface WritingScrambleItem {
  id: string;
  promptTr: string;
  correctSentence: string;
  words: string[];
}

export interface WritingTranslateItem {
  id: string;
  promptTr: string;
  acceptedAnswers: string[];
  hintEn: string;
  explanationTr: string;
}

export interface WritingContent {
  scramble: WritingScrambleItem[];
  translate: WritingTranslateItem[];
}

export interface QuizQuestion {
  id: string;
  questionType?: 'standard' | 'dialogue' | 'reading-table' | 'lgs';
  stimulus?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationTr: string;
}

export interface UnitContent {
  unitId: string;
  grammar: GrammarContent;
  vocabulary: VocabItem[];
  matching: MatchingPair[];
  fillInBlanks: FillBlankItem[];
  listening: ListeningContent;
  speaking: SpeakingItem[];
  reading: ReadingContent;
  writing: WritingContent;
  quiz: QuizQuestion[];
}

export interface ModuleDefinition {
  id: ModuleId;
  number: number;
  label: string;
  shortLabel: string;
  xpReward: number;
  description: string;
}

export interface UnitProgress {
  completedModules: Partial<Record<ModuleId, boolean>>;
  quizBestScore?: number; // 0..100
  matchingBestSeconds?: number;
  learnedVocabIds: string[];
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  unlockedBadges: string[];
  units: Record<string, UnitProgress>;
  totalQuizzesPassed: number;
  totalMatchingWins: number;
  totalSpeakingDone: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  xpThreshold?: number;
  accent: 'amber' | 'emerald' | 'sky' | 'rose' | 'indigo' | 'orange' | 'teal';
  icon: 'trophy' | 'flame' | 'star' | 'book' | 'mic' | 'target' | 'award' | 'zap';
}
