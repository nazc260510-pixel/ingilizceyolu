import { UNIT_CONTENT_REGISTRY, getUnitContent } from '@/src/data/curriculumData';
import { getWorkshopUnitsByGrade } from '@/src/data/workshopData';
import type { GradeLevel, SpeakingItem } from '@/src/types/curriculum';
import type { Storybook } from '@/src/types/storybook';

export interface GlossaryEntry {
  word: string;
  tr: string;
  pronunciation?: string;
  pos?: string;
  variants?: string[];
}

// Common short words excluded from cross-unit grade-wide expansion to avoid cluttering texts
const CROSS_UNIT_STOP_WORDS = new Set([
  'in',
  'on',
  'at',
  'to',
  'of',
  'is',
  'am',
  'be',
  'do',
  'go',
  'he',
  'we',
  'it',
  'my',
  'no',
  'or',
  'so',
  'up',
  'by',
  'as',
  'an',
  'if',
  'hi',
  'ok',
  'his',
  'her',
  'too',
  'the',
  'and',
  'for',
  'you',
  'she',
  'can',
  'not',
  'are',
  'yes',
  'one',
  'two',
  'six',
  'ten',
  'old',
  'new',
  'big',
  'fun',
  'way',
  'too',
]);

// Minimal unit-level stop words (strictly 2-letter function words)
const UNIT_STOP_WORDS = new Set([
  'in',
  'on',
  'at',
  'to',
  'of',
  'is',
  'am',
  'be',
  'do',
  'he',
  'we',
  'it',
  'my',
  'no',
  'or',
  'so',
  'up',
  'by',
  'as',
  'an',
  'if',
  'ok',
]);

function inflectRegularVerbOrNoun(word: string): string[] {
  const lower = word.toLowerCase();
  if (lower === 'have') return ['has', 'had'];
  if (lower === 'do') return ['does', 'did'];
  if (lower === 'go') return ['goes', 'went'];
  if (/(s|x|z|ch|sh|o)$/i.test(lower)) {
    return [`${word}es`];
  }
  if (/[^aeiou]y$/i.test(lower)) {
    return [`${word.slice(0, -1)}ies`];
  }
  return [`${word}s`];
}

function expandInflections(word: string): string[] {
  const clean = word.trim();
  if (!clean) return [];
  const lower = clean.toLowerCase();
  const variants = new Set<string>([clean]);

  // "be born" -> "was born", "were born"
  if (lower.startsWith('be ')) {
    const rest = clean.slice(3).trim();
    if (rest) {
      variants.add(`was ${rest}`);
      variants.add(`were ${rest}`);
    }
  }

  const parts = clean.split(/\s+/);
  // Plural / 3rd-person singular on last word (single words & noun phrases)
  const last = parts[parts.length - 1];
  if (last && /^[a-zA-Z]{3,}$/.test(last)) {
    const prefix = parts.length > 1 ? `${parts.slice(0, -1).join(' ')} ` : '';
    for (const inf of inflectRegularVerbOrNoun(last)) {
      variants.add(`${prefix}${inf}`);
    }
  }

  // First-word 3rd-person verb inflection for phrasal verbs & routines ("wake up" -> "wakes up", "go to bed" -> "goes to bed")
  if (parts.length >= 2) {
    const first = parts[0];
    if (first && /^[a-zA-Z]{2,}$/.test(first)) {
      const rest = parts.slice(1).join(' ');
      for (const inf of inflectRegularVerbOrNoun(first)) {
        variants.add(`${inf} ${rest}`);
      }
    }
  }

  return Array.from(variants);
}

function expandGlossaryPair(
  en: string,
  tr: string,
  extra?: { pronunciation?: string; pos?: string },
  options?: { allowTwoChar?: boolean }
): GlossaryEntry[] {
  const cleanEn = en.replace(/\([^)]*\)/g, '').trim();
  const cleanTr = tr.trim();
  if (!cleanEn || !cleanTr) return [];

  const enParts = cleanEn.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean);
  const trParts = cleanTr.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean);
  const pronParts = extra?.pronunciation
    ? extra.pronunciation.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean)
    : [];

  const pairs = enParts.map((word, idx) => ({
    word,
    tr: enParts.length > 1 && enParts.length === trParts.length ? trParts[idx] : cleanTr,
    pronunciation:
      enParts.length > 1 && enParts.length === pronParts.length
        ? pronParts[idx]
        : extra?.pronunciation,
    pos: extra?.pos,
  }));

  const minLen = options?.allowTwoChar ? 2 : 3;
  return pairs
    .filter((p) => p.word.length >= minLen && !UNIT_STOP_WORDS.has(p.word.toLowerCase()))
    .map((p) => ({
      ...p,
      variants: expandInflections(p.word),
    }));
}

function mergeEntries(groups: GlossaryEntry[][]): GlossaryEntry[] {
  const byKey = new Map<string, GlossaryEntry>();
  for (const group of groups) {
    for (const item of group) {
      const key = item.word.toLowerCase();
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, {
          ...item,
          variants: item.variants ? [...item.variants] : [item.word],
        });
      } else {
        const mergedVariants = new Set([
          ...(existing.variants || [existing.word]),
          ...(item.variants || [item.word]),
        ]);
        byKey.set(key, {
          word: existing.word,
          tr: existing.tr,
          pronunciation: existing.pronunciation || item.pronunciation,
          pos: existing.pos || item.pos,
          variants: Array.from(mergedVariants),
        });
      }
    }
  }
  return Array.from(byKey.values());
}

function getGradeFallbackEntries(grade: GradeLevel, excludeUnitId?: string): GlossaryEntry[] {
  const gradePrefix = `g${grade}-`;
  const unitEntries: GlossaryEntry[] = [];
  for (const [id, content] of Object.entries(UNIT_CONTENT_REGISTRY)) {
    if (!id.startsWith(gradePrefix) || id === excludeUnitId) continue;
    for (const v of content.vocabulary) {
      unitEntries.push(...expandGlossaryPair(v.en, v.tr, { pronunciation: v.pronunciation }));
    }
    for (const g of content.reading.glossary) {
      unitEntries.push(...expandGlossaryPair(g.word, g.tr));
    }
  }

  for (const ws of getWorkshopUnitsByGrade(grade)) {
    if (ws.unitId === excludeUnitId) continue;
    for (const v of ws.vocabulary) {
      unitEntries.push(...expandGlossaryPair(v.en, v.tr));
    }
  }

  return unitEntries.filter(
    (entry) => entry.word.length >= 3 && !CROSS_UNIT_STOP_WORDS.has(entry.word.toLowerCase())
  );
}

/**
 * Builds an interactive glossary for a specific unit (Listening, Speaking, Dialogue).
 * Combines the unit's reading glossary, target vocabulary (with Turkish pronunciation tips),
 * matching workshop vocabulary, and grade-level target words as fallback.
 */
export function buildUnitGlossary(unitId: string, grade?: GradeLevel): GlossaryEntry[] {
  const unit = getUnitContent(unitId);
  const resolvedGrade =
    grade || (Number(unitId.match(/^g(\d+)-/)?.[1] || 5) as GradeLevel);

  const primary: GlossaryEntry[] = [];
  const secondary: GlossaryEntry[] = [];

  if (unit) {
    for (const g of unit.reading.glossary) {
      primary.push(...expandGlossaryPair(g.word, g.tr, undefined, { allowTwoChar: true }));
    }
    for (const v of unit.vocabulary) {
      primary.push(
        ...expandGlossaryPair(v.en, v.tr, { pronunciation: v.pronunciation }, { allowTwoChar: true })
      );
    }
  }

  const wsUnit = getWorkshopUnitsByGrade(resolvedGrade).find((w) => w.unitId === unitId);
  if (wsUnit) {
    for (const v of wsUnit.vocabulary) {
      secondary.push(...expandGlossaryPair(v.en, v.tr));
    }
  }

  const gradeFallback = getGradeFallbackEntries(resolvedGrade, unitId);
  return mergeEntries([primary, secondary, gradeFallback]);
}

/**
 * Enriches unit glossary with the active SpeakingItem's focusWord & unit context.
 */
export function buildSpeakingGlossary(
  baseGlossary: GlossaryEntry[] = [],
  item?: SpeakingItem
): GlossaryEntry[] {
  if (!item?.focusWord) return baseGlossary;
  const cleanFocus = item.focusWord.trim();
  if (!cleanFocus) return baseGlossary;

  const existing = baseGlossary.find(
    (e) =>
      e.word.toLowerCase() === cleanFocus.toLowerCase() ||
      (e.variants || []).some((v) => v.toLowerCase() === cleanFocus.toLowerCase())
  );
  if (existing) return baseGlossary;

  const fallbackEntry: GlossaryEntry = {
    word: cleanFocus,
    tr: item.translationTr,
    variants: expandInflections(cleanFocus),
  };
  return mergeEntries([[fallbackEntry], baseGlossary]);
}

/**
 * Builds an interactive glossary for a Storybook from its 6 curated miniDictionary
 * entries plus all grade-appropriate curriculum & workshop vocabulary.
 */
export function buildStoryGlossary(book: Storybook): GlossaryEntry[] {
  const storyDict = book.miniDictionary.flatMap((item) =>
    expandGlossaryPair(item.en, item.tr, { pos: item.pos }, { allowTwoChar: true })
  );
  const gradePool = getGradeFallbackEntries(book.grade);
  return mergeEntries([storyDict, gradePool]);
}

/**
 * Builds an interactive glossary for PracticeWorkshopView's unit tabs.
 */
export function buildWorkshopGlossary(
  unitId: string,
  grade: GradeLevel,
  workshopVocab: Array<{ en: string; tr: string }>
): GlossaryEntry[] {
  const wsEntries = workshopVocab.flatMap((v) =>
    expandGlossaryPair(v.en, v.tr, undefined, { allowTwoChar: true })
  );
  const unitEntries = buildUnitGlossary(unitId, grade);
  return mergeEntries([wsEntries, unitEntries]);
}

export interface TextGlossaryToken {
  text: string;
  entry?: GlossaryEntry;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Splits English text safely into plain spans and matched glossary spans
 * using strict word boundaries (never matches inside unrelated words).
 */
export function tokenizeTextWithGlossary(
  text: string,
  entries: GlossaryEntry[]
): TextGlossaryToken[] {
  if (!text || entries.length === 0) {
    return [{ text }];
  }

  const variantToEntry = new Map<string, GlossaryEntry>();
  for (const entry of entries) {
    const allForms = entry.variants && entry.variants.length > 0 ? entry.variants : [entry.word];
    for (const form of allForms) {
      const cleaned = form.trim();
      if (cleaned.length < 2) continue;
      const key = cleaned.toLowerCase();
      if (!variantToEntry.has(key)) {
        variantToEntry.set(key, entry);
      }
    }
  }

  const allPatterns = Array.from(variantToEntry.keys()).sort((a, b) => b.length - a.length);
  if (allPatterns.length === 0) {
    return [{ text }];
  }

  // Filter out patterns that don't actually appear anywhere in this text (keeps regex tiny & fast)
  const lowerText = text.toLowerCase();
  const activePatterns = allPatterns.filter((pat) => lowerText.includes(pat));
  if (activePatterns.length === 0) {
    return [{ text }];
  }

  const escaped = activePatterns.map(escapeRegExp).join('|');
  const regex = new RegExp(`(?<![A-Za-z])(${escaped})(?![A-Za-z])`, 'gi');

  const tokens: TextGlossaryToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const matchIndex = match.index ?? 0;
    const matchedText = match[0];
    if (matchIndex > lastIndex) {
      tokens.push({ text: text.slice(lastIndex, matchIndex) });
    }
    const entry = variantToEntry.get(matchedText.toLowerCase());
    tokens.push({ text: matchedText, entry });
    lastIndex = matchIndex + matchedText.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ text: text.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ text }];
}
