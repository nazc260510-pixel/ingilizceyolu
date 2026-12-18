import type { GradeLevel, UnitContent, UnitMeta, VocabItem } from '@/src/types/curriculum';
import { ALL_UNITS_META, GRADES_META, getGradeMeta, getUnitMeta, getUnitsByGrade } from './curriculumMeta';
import { GRADES_2_TO_4_CONTENT } from './units/grades2to4';
import { GRADE_2_EXTRA_CONTENT } from './units/grade2Extra';
import { GRADE_3_EXTRA_CONTENT } from './units/grade3Extra';
import { GRADE_4_EXTRA_CONTENT } from './units/grade4Extra';
import { GRADES_5_TO_6_CONTENT } from './units/grades5to6';
import { GRADE_5_EXTRA_CONTENT } from './units/grade5Extra';
import { GRADE_6_EXTRA_CONTENT } from './units/grade6Extra';
import { GRADES_7_TO_8_CONTENT } from './units/grades7to8';
import { GRADE_7_EXTRA_CONTENT } from './units/grade7Extra';
import { GRADE_8_EXTRA_CONTENT } from './units/grade8Extra';

/**
 * MODÜLER MÜFREDAT VERİ MERKEZİ
 * ------------------------------------------------------------------
 * Tüm 7 sınıf (2-8) ve 70 resmi MEB ünitesi `curriculumMeta.ts` içinde tanımlıdır.
 * - 2, 3, 4, 5, 6, 7 ve 8. sınıfların TÜM 10 ünitesi (70/70 ünite) 9 modülüyle eksiksiz doludur.
 * - 8. sınıf testlerinin tamamı LGS tarzı diyalog, tablo ve metin yorumlama formatındadır.
 */
export const UNIT_CONTENT_REGISTRY: Record<string, UnitContent> = {
  ...GRADES_2_TO_4_CONTENT,
  ...GRADE_2_EXTRA_CONTENT,
  ...GRADE_3_EXTRA_CONTENT,
  ...GRADE_4_EXTRA_CONTENT,
  ...GRADES_5_TO_6_CONTENT,
  ...GRADE_5_EXTRA_CONTENT,
  ...GRADE_6_EXTRA_CONTENT,
  ...GRADES_7_TO_8_CONTENT,
  ...GRADE_7_EXTRA_CONTENT,
  ...GRADE_8_EXTRA_CONTENT,
};

/** Yeni üniteler eklerken kullanılabilecek boş başlangıç şablonu. */
export function createEmptyUnitTemplate(unitId: string): UnitContent {
  return {
    unitId,
    grammar: {
      summary: 'Ünite konu özeti.',
      rules: [],
      dialogue: { title: 'Örnek Diyalog', lines: [] },
    },
    vocabulary: [],
    matching: [],
    fillInBlanks: [],
    listening: {
      title: 'Dinleme Metni',
      contextTr: 'Metni dinle ve soruları yanıtla.',
      script: '',
      scriptTr: '',
      questions: [],
      orderTask: { id: `${unitId}-lo-1`, audioText: '', translationTr: '', words: [] },
    },
    speaking: [],
    reading: { title: 'Okuma Parçası', levelLabel: 'A1', paragraphs: [], glossary: [], questions: [] },
    writing: { scramble: [], translate: [] },
    quiz: [],
  };
}

export function getUnitContent(unitId: string): UnitContent | undefined {
  return UNIT_CONTENT_REGISTRY[unitId];
}

export function isUnitReady(unitId: string): boolean {
  return Boolean(UNIT_CONTENT_REGISTRY[unitId]);
}

export function getReadyUnitCountForGrade(grade: GradeLevel): number {
  return getUnitsByGrade(grade).filter((u) => isUnitReady(u.id)).length;
}

export interface SearchResultItem {
  type: 'unit' | 'vocab';
  id: string;
  unit: UnitMeta;
  title: string;
  subtitle: string;
  isReady: boolean;
  vocab?: VocabItem;
}

export function searchCurriculum(rawQuery: string, limit = 10): SearchResultItem[] {
  const q = rawQuery.trim().toLocaleLowerCase('tr');
  if (q.length < 2) return [];

  const unitMatches: SearchResultItem[] = [];
  for (const unit of ALL_UNITS_META) {
    const haystack = `${unit.grade}. sınıf ${unit.unitNumber}. ünite ${unit.title} ${unit.titleTr} ${unit.topicFocus}`.toLocaleLowerCase('tr');
    if (haystack.includes(q)) {
      unitMatches.push({
        type: 'unit',
        id: `unit-${unit.id}`,
        unit,
        title: `${unit.unitNumber}. ${unit.title}`,
        subtitle: `${unit.grade}. Sınıf · ${unit.titleTr}`,
        isReady: isUnitReady(unit.id),
      });
    }
  }

  const vocabMatches: SearchResultItem[] = [];
  for (const [unitId, content] of Object.entries(UNIT_CONTENT_REGISTRY)) {
    const unit = getUnitMeta(unitId);
    if (!unit) continue;
    for (const v of content.vocabulary) {
      const enMatch = v.en.toLowerCase().includes(q);
      const trMatch = v.tr.toLocaleLowerCase('tr').includes(q);
      if (enMatch || trMatch) {
        vocabMatches.push({
          type: 'vocab',
          id: `vocab-${v.id}`,
          unit,
          title: `${v.en} — ${v.tr}`,
          subtitle: `${unit.grade}. Sınıf · ${unit.title}`,
          isReady: true,
          vocab: v,
        });
      }
    }
  }

  return [...unitMatches.slice(0, 6), ...vocabMatches.slice(0, 6)].slice(0, limit);
}

export {
  ALL_UNITS_META,
  GRADES_META,
  getGradeMeta,
  getUnitMeta,
  getUnitsByGrade,
};
