import type { GradeLevel } from '@/src/types/curriculum';
import type { StoryPage, Storybook } from '@/src/types/storybook';
import { ELEMENTARY_AND_GRADE5_STORIES } from '@/src/data/storiesElementary';
import { MIDDLE_SCHOOL_STORIES } from '@/src/data/storiesMiddle';
import { STORY_PAGE_TRANSLATIONS } from '@/src/data/storyTranslations';

function hydrateTranslations(books: Storybook[]): Storybook[] {
  return books.map((book) => {
    const trPages = STORY_PAGE_TRANSLATIONS[book.id];
    const pages = book.pages.map((page, idx) => ({
      ...page,
      translationTr: trPages?.[idx] ?? page.translationTr ?? '',
    })) as [StoryPage, StoryPage, StoryPage, StoryPage];
    return { ...book, pages };
  });
}

export const ALL_STORYBOOKS: Storybook[] = hydrateTranslations([
  ...ELEMENTARY_AND_GRADE5_STORIES,
  ...MIDDLE_SCHOOL_STORIES,
]);

export const STORY_GRADES: GradeLevel[] = [2, 3, 4, 5, 6, 7, 8];

export function getStoriesByGrade(grade: GradeLevel): Storybook[] {
  return ALL_STORYBOOKS.filter((book) => book.grade === grade);
}

export function getStoryById(storyId: string): Storybook | undefined {
  return ALL_STORYBOOKS.find((book) => book.id === storyId);
}
