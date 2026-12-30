import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { GRADES_META } from '@/src/data/curriculumMeta';
import { STORY_GRADES, getStoriesByGrade } from '@/src/data/storybookData';
import type { GradeLevel } from '@/src/types/curriculum';
import type { BookCoverTone, Storybook } from '@/src/types/storybook';
import { StoryBookCover } from '@/src/components/stories/StoryBookCover';
import { StorybookReader } from '@/src/components/stories/StorybookReader';

interface StorybooksViewProps {
  completedStoryIds: string[];
  onCompleteStory: (storyId: string, correctCount: number) => void;
  onCelebrate: () => void;
}

const COVER_ACCENT_STYLES: Record<
  BookCoverTone,
  { spine: string; band: string; button: string }
> = {
  emerald: {
    spine: 'bg-emerald-700',
    band: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  sky: {
    spine: 'bg-sky-700',
    band: 'bg-sky-50 text-sky-800 border-sky-200',
    button: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  amber: {
    spine: 'bg-amber-600',
    band: 'bg-amber-50 text-amber-800 border-amber-200',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  rose: {
    spine: 'bg-rose-700',
    band: 'bg-rose-50 text-rose-800 border-rose-200',
    button: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  indigo: {
    spine: 'bg-indigo-700',
    band: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  teal: {
    spine: 'bg-teal-700',
    band: 'bg-teal-50 text-teal-800 border-teal-200',
    button: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  orange: {
    spine: 'bg-orange-600',
    band: 'bg-orange-50 text-orange-800 border-orange-200',
    button: 'bg-orange-600 hover:bg-orange-700 text-white',
  },
};

export function StorybooksView({
  completedStoryIds,
  onCompleteStory,
  onCelebrate,
}: StorybooksViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(2);
  const [activeBook, setActiveBook] = useState<Storybook | null>(null);

  const meta = useMemo(
    () => GRADES_META.find((g) => g.grade === selectedGrade),
    [selectedGrade]
  );

  const shelfBooks = useMemo(
    () => getStoriesByGrade(selectedGrade),
    [selectedGrade]
  );

  const shelfCompletedCount = useMemo(
    () => shelfBooks.filter((b) => completedStoryIds.includes(b.id)).length,
    [shelfBooks, completedStoryIds]
  );

  if (activeBook) {
    return (
      <StorybookReader
        book={activeBook}
        alreadyCompleted={completedStoryIds.includes(activeBook.id)}
        onBackToShelf={() => setActiveBook(null)}
        onCompleteBook={onCompleteStory}
        onCelebrate={onCelebrate}
      />
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-5 sm:px-6 sm:py-7">
      {/* Compact Header & Single-Row Horizontal Grade Tabs */}
      <div className="mb-4 sm:mb-5">
        <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          İngilizce Hikaye Kitapları <span className="text-sm font-semibold text-slate-500 sm:text-base">/ English Storybooks</span>
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
          Sınıfını seçerek seviyene uygun hikayeleri sesli dinle, Türkçe çevirisini incele ve soruları çöz.
        </p>

        {/* Single-Row Scrollable Grade Selector */}
        <div
          className="mt-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:gap-2"
          role="tablist"
          aria-label="Sınıf seçimi"
        >
          {STORY_GRADES.map((grade) => {
            const active = selectedGrade === grade;
            return (
              <button
                key={grade}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGrade(grade)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {grade}. Sınıf
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Grade Shelf (Only 3 Storybooks) */}
      <section
        key={`shelf-${selectedGrade}`}
        aria-label={`${selectedGrade}. Sınıf Kitaplığı`}
        className="animate-fade-up rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
      >
        {/* Shelf Header with Only Selected Grade Read Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold text-white shadow-2xs"
              style={{ backgroundColor: meta?.accentHex || '#059669' }}
            >
              {selectedGrade}.
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {selectedGrade}. Sınıf Kitaplığı <span className="text-sm font-semibold text-slate-500">/ Grade {selectedGrade} Library</span>
              </h2>
              <p className="text-xs text-slate-500">
                {meta?.stage} · {shelfBooks.length} Hikaye Kitabı
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 tabular-nums">
            {shelfCompletedCount}/{shelfBooks.length} okundu
          </div>
        </div>

        {/* 3 Books on the Active Shelf */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {shelfBooks.map((book) => {
            const accent = COVER_ACCENT_STYLES[book.coverTone];
            const isDone = completedStoryIds.includes(book.id);

            return (
              <article
                key={book.id}
                onClick={() => setActiveBook(book)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FFFDF8] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                {/* Book Spine Strip */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-2.5 ${accent.spine}`}
                />

                <div className="flex flex-1 flex-col pl-5 pr-4 pt-4 pb-4">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-slate-500">
                      Kitap #{book.storyNumber} · {book.pages.length} Sayfa + Sözlük &amp; Test
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Okundu
                      </span>
                    )}
                  </div>

                  {/* Modern Digital Book Cover */}
                  <div className="relative transition-transform duration-300 group-hover:scale-[1.02]">
                    <StoryBookCover
                      bookTitle={book.title}
                      bookTitleTr={book.titleTr}
                      unitThemeTr={book.unitThemeTr}
                      coverTone={book.coverTone}
                      isCover={true}
                    />
                  </div>

                  {/* Title & Theme Metadata */}
                  <div className="mt-3.5 flex-1">
                    <div className="text-[11px] font-semibold text-emerald-700">
                      {book.unitThemeTr}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-emerald-700">
                      {book.title}{' '}
                      <span className="text-sm font-semibold text-slate-500">
                        ({book.titleTr})
                      </span>
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {book.subtitleTr}
                    </p>
                  </div>

                  {/* Open Book Action */}
                  <div className="mt-4 border-t border-slate-100 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveBook(book);
                      }}
                      className={`btn-tactile flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${accent.button}`}
                    >
                      <span>Kitabı Aç</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Subtle Wooden Shelf Ledge Accent */}
        <div
          aria-hidden="true"
          className="mt-5 h-2.5 w-full rounded-full bg-gradient-to-b from-amber-200/70 to-amber-300/60 shadow-inner"
        />
      </section>
    </div>
  );
}
