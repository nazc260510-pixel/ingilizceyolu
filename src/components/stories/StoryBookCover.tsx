import { BrandLogo } from '@/src/components/BrandLogo';
import type { BookCoverTone } from '@/src/types/storybook';

interface StoryBookCoverProps {
  bookTitle: string;
  bookTitleTr?: string;
  unitThemeTr: string;
  coverTone?: BookCoverTone;
  isCover?: boolean;
  pageNumber?: number;
  totalPages?: number;
  className?: string;
}

const COVER_PALETTES: Record<
  BookCoverTone,
  {
    bg: string;
    glow: string;
    spine: string;
    frame: string;
    divider: string;
    subtitle: string;
    pageBadge: string;
  }
> = {
  emerald: {
    bg: 'from-emerald-600 via-emerald-700 to-teal-900',
    glow: 'from-emerald-300/25 via-transparent to-teal-950/35',
    spine: 'from-emerald-950/50 via-emerald-900/20 to-white/15',
    frame: 'border-emerald-200/35',
    divider: 'bg-emerald-200/60',
    subtitle: 'text-emerald-50/95',
    pageBadge: 'text-emerald-100/85',
  },
  sky: {
    bg: 'from-sky-600 via-sky-700 to-blue-900',
    glow: 'from-sky-200/25 via-transparent to-blue-950/35',
    spine: 'from-blue-950/50 via-blue-900/20 to-white/15',
    frame: 'border-sky-200/35',
    divider: 'bg-sky-200/60',
    subtitle: 'text-sky-50/95',
    pageBadge: 'text-sky-100/85',
  },
  amber: {
    bg: 'from-amber-500 via-amber-600 to-orange-800',
    glow: 'from-yellow-200/30 via-transparent to-orange-950/30',
    spine: 'from-orange-950/45 via-amber-900/20 to-white/20',
    frame: 'border-amber-100/40',
    divider: 'bg-amber-100/70',
    subtitle: 'text-amber-50/95',
    pageBadge: 'text-amber-100/90',
  },
  rose: {
    bg: 'from-rose-600 via-rose-700 to-pink-900',
    glow: 'from-rose-200/25 via-transparent to-pink-950/35',
    spine: 'from-pink-950/50 via-rose-900/20 to-white/15',
    frame: 'border-rose-200/35',
    divider: 'bg-rose-200/60',
    subtitle: 'text-rose-50/95',
    pageBadge: 'text-rose-100/85',
  },
  indigo: {
    bg: 'from-indigo-600 via-indigo-700 to-slate-900',
    glow: 'from-indigo-200/25 via-transparent to-slate-950/40',
    spine: 'from-slate-950/55 via-indigo-900/25 to-white/15',
    frame: 'border-indigo-200/35',
    divider: 'bg-indigo-200/60',
    subtitle: 'text-indigo-50/95',
    pageBadge: 'text-indigo-100/85',
  },
  teal: {
    bg: 'from-teal-600 via-teal-700 to-cyan-900',
    glow: 'from-teal-200/25 via-transparent to-cyan-950/35',
    spine: 'from-cyan-950/50 via-teal-900/20 to-white/15',
    frame: 'border-teal-200/35',
    divider: 'bg-teal-200/60',
    subtitle: 'text-teal-50/95',
    pageBadge: 'text-teal-100/85',
  },
  orange: {
    bg: 'from-orange-500 via-orange-600 to-amber-800',
    glow: 'from-amber-200/25 via-transparent to-orange-950/35',
    spine: 'from-orange-950/50 via-orange-900/20 to-white/15',
    frame: 'border-orange-100/40',
    divider: 'bg-orange-100/70',
    subtitle: 'text-orange-50/95',
    pageBadge: 'text-orange-100/90',
  },
};

export function StoryBookCover({
  bookTitle,
  bookTitleTr,
  unitThemeTr,
  coverTone = 'emerald',
  isCover = false,
  pageNumber,
  totalPages,
  className = '',
}: StoryBookCoverProps) {
  const palette = COVER_PALETTES[coverTone] || COVER_PALETTES.emerald;

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${palette.bg} shadow-md ring-1 ring-black/10 ${className}`}
    >
      {/* Subtle publisher sheen gradient */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${palette.glow}`}
      />

      {/* Left hardcover binding crease */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r ${palette.spine}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-4 w-px bg-white/15"
      />

      {/* Clean inner hairline book frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 sm:inset-3 rounded-xl border ${palette.frame}`}
      />

      {/* Centered Owl Logo + Book Title + Unit Theme */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-7 py-4 text-center sm:px-9">
        <div
          className={`mb-2.5 flex shrink-0 items-center justify-center rounded-xl bg-white/95 p-0.5 shadow-md ring-1 ring-black/5 ${
            isCover ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-11 w-11 sm:h-12 sm:w-12'
          }`}
        >
          <BrandLogo
            className={isCover ? 'h-8 w-8 sm:h-9 sm:w-9 shrink-0' : 'h-10 w-10 sm:h-11 sm:w-11 shrink-0'}
          />
        </div>

        <div
          className={`font-display font-bold tracking-tight text-white [text-wrap:balance] drop-shadow-xs ${
            isCover
              ? 'text-base leading-snug sm:text-lg'
              : 'text-xl leading-snug sm:text-2xl'
          }`}
        >
          {bookTitle}
        </div>
        {bookTitleTr && (
          <div
            className={`mt-0.5 max-w-[92%] font-medium leading-snug [text-wrap:balance] ${palette.subtitle} ${
              isCover ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'
            }`}
          >
            ({bookTitleTr})
          </div>
        )}

        <div aria-hidden="true" className={`my-2 h-px w-10 rounded-full ${palette.divider}`} />

        <div
          className={`max-w-[92%] font-medium leading-snug [text-wrap:balance] ${palette.subtitle} ${
            isCover ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'
          }`}
        >
          {unitThemeTr}
        </div>

        {!isCover && typeof pageNumber === 'number' && typeof totalPages === 'number' && (
          <div className={`mt-3 text-[11px] font-semibold tabular-nums ${palette.pageBadge}`}>
            Sayfa {pageNumber} / {totalPages}
          </div>
        )}
      </div>
    </div>
  );
}
