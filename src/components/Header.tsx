import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Flame, Menu, Search, Sparkles, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { searchCurriculum, type SearchResultItem } from '@/src/data/curriculumData';
import type { ModuleId, UserProgress } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish } from '@/src/utils/audio';
import {
  isSiteSoundMuted,
  subscribeSiteSoundMuted,
  toggleSiteSoundMuted,
} from '@/src/utils/soundFx';
import { PWAInstallButton } from '@/src/components/PWAInstallButton';
import { BrandLogo } from '@/src/components/BrandLogo';

interface HeaderProps {
  progress: UserProgress;
  hasTopBanner?: boolean;
  isStoriesActive?: boolean;
  isWorkshopActive?: boolean;
  isAskAiActive?: boolean;
  onGoHome: () => void;
  onOpenMobileMenu: () => void;
  onSelectUnit: (unitId: string, initialModule?: ModuleId) => void;
  onOpenStories: () => void;
  onOpenWorkshop: () => void;
  onOpenAskAi: () => void;
  onOpenBadges: () => void;
}

export function Header({
  progress,
  hasTopBanner = false,
  isStoriesActive = false,
  isWorkshopActive = false,
  isAskAiActive = false,
  onGoHome,
  onOpenMobileMenu,
  onSelectUnit,
  onOpenStories,
  onOpenWorkshop,
  onOpenAskAi,
  onOpenBadges,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(() => isSiteSoundMuted());
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => searchCurriculum(query, 10), [query]);

  useEffect(() => {
    return subscribeSiteSoundMuted(setSoundMuted);
  }, []);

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
    <header
      className={`sticky z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md ${
        hasTopBanner ? 'top-9' : 'top-0'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        {/* Zone 1: Mobile Hamburger + Brand (desktop shows brand in sidebar) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Menüyü aç"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            aria-label="Ana sayfaya dön"
            title="Ana Sayfa"
            className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 lg:hidden cursor-pointer"
          >
            <BrandLogo className="h-10 w-10 shrink-0 shadow-xs rounded-xl transition-transform duration-150 group-hover:scale-105" />
            <span className="hidden min-[380px]:inline">
              İngilizce <span className="text-emerald-600">Akademi</span>
            </span>
          </button>
        </div>

        {/* Zone 2: Quick curriculum & vocabulary search (desktop width where sidebar holds brand) */}
        <div ref={searchWrapRef} className="relative hidden flex-1 max-w-sm lg:block">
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
                            speakEnglish(
                              item.vocab!.en,
                              LISTENING_NORMAL_RATE,
                              undefined,
                              undefined,
                              { grade: item.unit.grade }
                            );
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

        {/* Zone 3: Ask AI, Gamification & Badges */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAskAi}
            aria-label="Yapay Zekâya Soru Sor"
            aria-current={isAskAiActive ? 'page' : undefined}
            title="Yapay Zekâya Soru Sor"
            className={`btn-tactile inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer md:px-3 ${
              isAskAiActive
                ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-xs'
                : 'border-teal-200 bg-teal-50 text-[#0F766E] hover:bg-teal-100'
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span className="hidden md:inline">Yapay Zekâya Soru Sor</span>
          </button>

          <div
            title="Toplam Puan (XP)"
            className="hidden xl:flex items-center gap-1 text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0"
          >
            <Zap className="h-4 w-4 text-amber-500" />
            <span>{progress.xp}</span>
            <span className="text-xs font-medium text-slate-500">XP</span>
          </div>

          <div
            title="Günlük Çalışma Serisi"
            className="hidden xl:flex items-center gap-1 text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0"
          >
            <Flame className={`h-4 w-4 ${progress.streak > 0 ? 'text-orange-500' : 'text-slate-400'}`} />
            <span>{progress.streak}</span>
            <span className="text-xs font-medium text-slate-500">gün</span>
          </div>

          <button
            type="button"
            onClick={() => toggleSiteSoundMuted()}
            aria-label={soundMuted ? 'Site sesini aç' : 'Site sesini kapat'}
            aria-pressed={soundMuted}
            title={soundMuted ? 'Site ses efektleri kapalı — açmak için tıkla' : 'Site ses efektlerini kapat'}
            className={`btn-tactile flex h-9 w-9 items-center justify-center rounded-xl border transition-colors shrink-0 cursor-pointer ${
              soundMuted
                ? 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {soundMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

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
