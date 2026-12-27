import type { UnitQuizQuestion } from '@/src/data/unitQuizData';
import { GRADE_2_EXTENSIONS } from './grade2';
import { GRADE_3_EXTENSIONS } from './grade3';
import { GRADE_4_EXTENSIONS } from './grade4';
import { GRADE_5_EXTENSIONS } from './grade5';
import { GRADE_6_EXTENSIONS } from './grade6';
import { GRADE_7_EXTENSIONS } from './grade7';
import { GRADE_8_EXTENSIONS } from './grade8';

export const QUIZ_EXTENSIONS: Record<number, Record<number, UnitQuizQuestion[]>> = {
  2: GRADE_2_EXTENSIONS,
  3: GRADE_3_EXTENSIONS,
  4: GRADE_4_EXTENSIONS,
  5: GRADE_5_EXTENSIONS,
  6: GRADE_6_EXTENSIONS,
  7: GRADE_7_EXTENSIONS,
  8: GRADE_8_EXTENSIONS,
};
