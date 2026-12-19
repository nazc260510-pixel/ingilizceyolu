import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Flame, Gamepad2, Search, Volume2, X, Zap } from 'lucide-react';
import { searchCurriculum, type SearchResultItem } from '@/src/data/curriculumData';
import type { ModuleId, UserProgress } from '@/src/types/curriculum';
import { speakEnglish } from '@/src/utils/audio';
import { PWAInstallButton } from '@/src/components/PWAInstallButton';
import { BrandLogo } from '@/src/components/BrandLogo';

interface HeaderProps {
  progress: UserProgress;
  isGamesActive?: boolean;
  onGoHome: () => void;
  onOpenGames: () => void;
  onSelectUnit: (unitId: string, initialModule?: ModuleId) => void;
  onOpenBadges: () => void;
}

export function Header({
  progress,
  isGamesActive = false,
  onGoHome,
  onOpenGames,
  onSelectUnit,
  onOpenBadges,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => searchCurriculum(query, 10), [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePick = (item: SearchResultItem) => {
    setQuery('');
    setIsOpen(false);
    onSelectUnit(item.unit.id, item.type === 'vocab' ? 'vocabulary' : 'grammar');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-5 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand icon + wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandLogo className="h-9 w-9 shrink-0 shadow-xs rounded-[9px] transition-transform duration-150 group-hover:scale-105" />
          <span className="hidden min-[380px]:inline">
            İngilizce <span className="text-emerald-600">Akademi</span>
          </span>
        </button>

        {/* Primary nav tab: Games (Oyunlar) */}
        <nav aria-label="Ana menü" className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGames}
            className={`relative flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isGamesActive
                ? 'text-emerald-700'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            <Gamepad2 className="h-4 w-4 shrink-0" />
            <span>Games (Oyunlar)</span>
            {isGamesActive && (
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 left-2.5 right-2.5 h-0.5 rounded-full bg-emerald-600"
              />
            )}
          </button>
        </nav>

        {/* Zone 2: Quick curriculum & vocabulary search */}
        <div ref={searchWrapRef} className="relative hidden flex-1 max-w-md md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              placeholder="Ünite veya kelime ara (ör. Friendship, bagel)"
              aria-label="Ünite veya kelime ara"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Aramayı temizle"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {isOpen && query.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              {results.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-500">
                  “{query}” için ünite veya kelime bulunamadı.
                </div>
              ) : (
                <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                  {results.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-2 px-3 py-2.5 hover:bg-slate-50">
                      <button
                        type="button"
                        onClick={() => handlePick(item)}
                        className="flex min-w-0 flex-1 flex-col text-left cursor-pointer"
                      >
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {item.title}
                        </span>
                        <span className="truncate text-xs text-slate-500">
                          {item.subtitle} · {item.type === 'vocab' ? 'Kelime' : item.isReady ? 'Hazır Ünite' : 'Yakında'}
                        </span>
                      </button>
                      {item.vocab && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakEnglish(item.vocab!.en, 0.92);
                          }}
                          aria-label={`${item.vocab.en} kelimesini seslendir`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Gamification summary & badges trigger */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenGames}
            aria-label="Games (Oyunlar)"
            className={`sm:hidden flex items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isGamesActive
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Gamepad2 className="h-4 w-4 text-emerald-600" />
            <span>Oyun</span>
          </button>

          <div
            title="Toplam Puan (XP)"
            className="hidden min-[430px]:flex items-center gap-1 text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0"
          >
            <Zap className="h-4 w-4 text-amber-500" />
            <span>{progress.xp}</span>
            <span className="hidden text-xs font-medium text-slate-500 lg:inline">XP</span>
          </div>

          <div
            title="Günlük Çalışma Serisi"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0"
          >
            <Flame className={`h-4 w-4 ${progress.streak > 0 ? 'text-orange-500' : 'text-slate-400'}`} />
            <span>{progress.streak}</span>
            <span className="hidden text-xs font-medium text-slate-500 lg:inline">gün</span>
          </div>

          <PWAInstallButton />

          <button
            type="button"
            onClick={onOpenBadges}
            className="btn-tactile flex items-center gap-1.5 rounded-xl bg-slate-900 px-2.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5"
          >
            <Award className="h-4 w-4 text-amber-400" />
            <span className="hidden min-[480px]:inline">Rozetler</span>
            <span className="tabular-nums">({progress.unlockedBadges.length})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
