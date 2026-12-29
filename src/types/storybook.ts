import type { GradeLevel } from '@/src/types/curriculum';

export type StoryBackdrop =
  | 'classroom'
  | 'playground'
  | 'home'
  | 'city'
  | 'nature'
  | 'science'
  | 'shelter'
  | 'fair'
  | 'kitchen'
  | 'space'
  | 'camp'
  | 'cappadocia'
  | 'savannah'
  | 'sports'
  | 'beach';

export type StoryTimeOfDay = 'morning' | 'sunny' | 'sunset' | 'rainy' | 'night';

export type StoryProp =
  | 'owl-guide'
  | 'girl'
  | 'boy'
  | 'friends'
  | 'family'
  | 'balloons'
  | 'cat'
  | 'dog'
  | 'bird'
  | 'rabbit'
  | 'books'
  | 'slide'
  | 'bus'
  | 'bike'
  | 'beaker'
  | 'globe'
  | 'ferris'
  | 'trophy'
  | 'cake'
  | 'tent'
  | 'planet'
  | 'rocket'
  | 'lion'
  | 'elephant'
  | 'pot'
  | 'phone'
  | 'recycle'
  | 'balloon-air'
  | 'volcano'
  | 'flag'
  | 'chess'
  | 'umbrella'
  | 'doctor'
  | 'guitar'
  | 'laptop'
  | 'basketball'
  | 'breakfast'
  | 'toys';

export interface StorySceneSpec {
  backdrop: StoryBackdrop;
  timeOfDay: StoryTimeOfDay;
  props: StoryProp[];
  captionEn: string;
}

export interface StoryPage {
  pageNumber: number;
  sentences: string[];
  translationTr?: string;
  scene: StorySceneSpec;
}

export interface StoryDictionaryWord {
  en: string;
  tr: string;
  pos: string;
}

export interface StoryComprehensionQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTr: string;
}

export type BookCoverTone =
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'rose'
  | 'indigo'
  | 'teal'
  | 'orange';

export interface Storybook {
  id: string;
  grade: GradeLevel;
  storyNumber: 1 | 2 | 3;
  unitThemeTr: string;
  title: string;
  titleTr: string;
  subtitleTr: string;
  coverTone: BookCoverTone;
  readingLevelLabel: string;
  pages: [StoryPage, StoryPage, StoryPage, StoryPage];
  miniDictionary: [
    StoryDictionaryWord,
    StoryDictionaryWord,
    StoryDictionaryWord,
    StoryDictionaryWord,
    StoryDictionaryWord,
    StoryDictionaryWord,
  ];
  questions: [
    StoryComprehensionQuestion,
    StoryComprehensionQuestion,
    StoryComprehensionQuestion,
    StoryComprehensionQuestion,
  ];
}
