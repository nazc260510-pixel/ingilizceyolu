import { ArrowLeft, RotateCcw, Star, Trophy, Zap } from 'lucide-react';

export interface SummaryStat {
  label: string;
  value: string;
}

interface GameSummaryModalProps {
  gameTitle: string;
  subtitle: string;
  stars: 1 | 2 | 3;
  score: number;
  xpEarned: number;
  bestScore?: number;
  isNewRecord?: boolean;
  backLabel?: string;
  stats: SummaryStat[];
  onPlayAgain: () => void;
  onBackToHub: () => void;
}

export function GameSummaryModal({
  gameTitle,
  subtitle,
  stars,
  score,
  xpEarned,
  bestScore,
  isNewRecord,
  backLabel = 'Oyunlara Dön',
  stats,
  onPlayAgain,
  onBackToHub,
}: GameSummaryModalProps) {
  const headline =
    stars === 3
      ? 'Harika bir performans!'
      : stars === 2
      ? 'Çok iyi gidiyorsun!'
      : 'Güzel deneme, tekrar dene!';

  return (
    <div className="animate-pop mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-8">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
        <Trophy className="h-7 w-7" />
      </div>

      <div className="text-xs font-semibold text-emerald-700">{gameTitle}</div>
      <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {headline}
      </h2>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>

      {/* Earned Stars */}
      <div
        className="mt-6 flex items-center justify-center gap-3"
        aria-label={`${stars} / 3 yıldız kazandın`}
      >
        {[1, 2, 3].map((idx) => {
          const earned = idx <= stars;
          return (
            <div
              key={idx}
              style={{ animationDelay: `${(idx - 1) * 110}ms` }}
              className={`animate-star-pop flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors ${
                earned
                  ? 'border-amber-200 bg-amber-50 text-amber-400'
                  : 'border-slate-200 bg-slate-50 text-slate-300'
              } ${idx === 2 ? '-translate-y-1.5 h-16 w-16' : ''}`}
            >
              <Star
                className={`${idx === 2 ? 'h-9 w-9' : 'h-7 w-7'} ${
                  earned ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Main score + XP earned */}
      <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4">
        <div>
          <div className="text-xs font-medium text-slate-500">Oyun Skoru</div>
          <div className="mt-0.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {score}
          </div>
          {typeof bestScore === 'number' && bestScore > 0 && (
            <div className={`mt-1 text-[11px] font-bold tabular-nums ${isNewRecord ? 'text-amber-600' : 'text-slate-500'}`}>
              {isNewRecord ? 'Yeni Rekor!' : `En Yüksek: ${bestScore}`}
            </div>
          )}
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">Kazanılan XP</div>
          <div className="mt-0.5 flex items-center justify-center gap-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            <Zap className="h-5 w-5 text-amber-500" />
            <span>+{xpEarned}</span>
          </div>
        </div>
      </div>

      {/* Secondary metrics */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-600 tabular-nums">
        {stats.map((stat, i) => (
          <div key={stat.label} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
            <span className="text-slate-500">{stat.label}:</span>
            <span className="font-bold text-slate-900">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onPlayAgain}
          className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Tekrar Oyna</span>
        </button>
        <button
          type="button"
          onClick={onBackToHub}
          className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{backLabel}</span>
        </button>
      </div>
    </div>
  );
}
