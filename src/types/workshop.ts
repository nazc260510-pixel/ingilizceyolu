import type { GradeLevel } from '@/src/types/curriculum';

export type WorkshopTabId =
  | 'vocabulary'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'grammar'
  | 'speaking';

export interface WorkshopVocabItem {
  en: string;
  tr: string;
  exampleEn: string;
  exampleTr: string;
}

export interface WorkshopListeningItem {
  id: string;
  audioText: string;
  promptEn: string;
  promptTr: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanationTr: string;
}

export interface WorkshopTrueFalseQuestion {
  id: string;
  statementEn: string;
  isTrue: boolean;
  explanationTr: string;
}

export interface WorkshopReadingSection {
  title: string;
  textEn: string;
  textTr: string;
  questions: [
    WorkshopTrueFalseQuestion,
    WorkshopTrueFalseQuestion,
    WorkshopTrueFalseQuestion,
    WorkshopTrueFalseQuestion,
  ];
}

export interface WorkshopWritingItem {
  id: string;
  promptEn: string;
  promptTr: string;
  answerEn: string;
  words: string[];
  explanationTr: string;
}

export interface WorkshopGrammarItem {
  id: string;
  before: string;
  after: string;
  options: [string, string, string];
  answer: string;
  translationTr: string;
  explanationTr: string;
}

export interface WorkshopSpeakingItem {
  id: string;
  speakerPromptEn: string;
  speakerPromptTr: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanationTr: string;
}

export interface WorkshopUnitContent {
  unitId: string;
  grade: GradeLevel;
  unitNumber: number;
  title: string;
  titleTr: string;
  grammarFocusTr: string;
  vocabulary: WorkshopVocabItem[];
  listening: [
    WorkshopListeningItem,
    WorkshopListeningItem,
    WorkshopListeningItem,
    WorkshopListeningItem,
    WorkshopListeningItem,
  ];
  reading: WorkshopReadingSection;
  writing: [
    WorkshopWritingItem,
    WorkshopWritingItem,
    WorkshopWritingItem,
    WorkshopWritingItem,
    WorkshopWritingItem,
  ];
  grammar: [
    WorkshopGrammarItem,
    WorkshopGrammarItem,
    WorkshopGrammarItem,
    WorkshopGrammarItem,
    WorkshopGrammarItem,
  ];
  speaking: [
    WorkshopSpeakingItem,
    WorkshopSpeakingItem,
    WorkshopSpeakingItem,
    WorkshopSpeakingItem,
  ];
}
