import { useState } from 'react';
import { Award, BookOpen, Flame, Lock, Mic, RotateCcw, Star, Target, Trophy, X, Zap } from 'lucide-react';
import type { BadgeDefinition, UserProgress } from '@/src/types/curriculum';
import { BADGES } from '@/src/utils/audio';
import { getLevelInfo } from '@/src/utils/storage';

interface BadgesModalProps {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
  onResetProgress: () => void;
}

const ACCENT_MAP: Record<BadgeDefinition['accent'], { bg: string; text: string; border: string }> = {
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
  sky: { bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-200' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-200' },
};

function renderBadgeIcon(icon: BadgeDefinition['icon'], className: string) {
  switch (icon) {
    case 'trophy': return <Trophy className={className} />;
    case 'flame': return <Flame className={className} />;
    case 'star': return <Star className={className} />;
    case 'book': return <BookOpen className={className} />;
    case 'mic': return <Mic className={className} />;
    case 'target': return <Target className={className} />;
    case 'award': return <Award className={className} />;
    case 'zap': return <Zap className={className} />;
  }
}

export function BadgesModal({ isOpen, progress, onClose, onResetProgress }: BadgesModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const level = getLevelInfo(progress.xp);
  const completedModulesCount = Object.values(progress.units).reduce(
    (sum, unit) => sum + Object.values(unit.completedModules || {}).filter(Boolean).length,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Başarılar ve Rozetler"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Başarılar ve Rozetler <span className="text-sm font-semibold text-slate-500">/ Achievements &amp; Badges</span></h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="mb-6 flex flex-col items-center gap-5 rounded-2xl bg-slate-50 p-5 sm:flex-row">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm">
              <img
                src="/src/assets/images/badge_trophy_cup_1797616599440.jpg"
                alt="Başarı kupası"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>

            <div className="w-full flex-1 text-center sm:text-left">
              <div className="text-sm font-medium text-slate-500">Seviye {level.level} Öğrenci</div>
              <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 sm:justify-start">
                <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {progress.xp} XP
                </span>
                <span className="text-sm text-slate-600 tabular-nums">
                  {progress.streak} gün seri · {completedModulesCount} modül tamamlandı
                </span>
              </div>

              <div className="mt-3">
                <div className="mb-1 flex justify-between text-xs font-medium text-slate-500 tabular-nums">
                  <span>Sonraki seviye</span>
                  <span>{level.currentXp} / {level.neededXp} XP</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${level.percent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <h3 className="mb-3 font-display text-base font-bold text-slate-900">
            Rozet Koleksiyonu / Badge Collection ({progress.unlockedBadges.length} / {BADGES.length})
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BADGES.map((badge) => {
              const unlocked = progress.unlockedBadges.includes(badge.id);
              const style = ACCENT_MAP[badge.accent];
              return (
                <div
                  key={badge.id}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${
                    unlocked ? `${style.bg} ${style.border}` : 'border-slate-200 bg-slate-50/70 opacity-70'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      unlocked ? 'bg-white shadow-xs' : 'bg-slate-200/70'
                    }`}
                  >
                    {unlocked
                      ? renderBadgeIcon(badge.icon, `h-5 w-5 ${style.text}`)
                      : <Lock className="h-4 w-4 text-slate-400" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{badge.title}</span>
                      <span className={`text-xs font-semibold ${unlocked ? 'text-emerald-700' : 'text-slate-400'}`}>
                        {unlocked ? 'Kazanıldı' : 'Kilitli'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{badge.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              İlerlemeyi sıfırla
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-medium text-rose-700">Tüm XP ve ilerleme silinsin mi?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  onClose();
                }}
                className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Evet, sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg px-2 py-1 font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="btn-tactile rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}
