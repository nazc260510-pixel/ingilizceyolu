import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  Rocket,
  Search,
  Sprout,
  Sun,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import {
  GRADES_META,
  getReadyUnitCountForGrade,
  getUnitsByGrade,
  searchCurriculum,
} from '@/src/data/curriculumData';
import type { GradeLevel, ModuleId, UserProgress } from '@/src/types/curriculum';
import { speakEnglish } from '@/src/utils/audio';
import { getTotalCompletedModules, type LearningStats } from '@/src/utils/learningStore';
import { getGradeCompletionPercent } from '@/src/utils/storage';

interface HomeViewProps {
  progress: UserProgress;
  learningStats: LearningStats;
  onSelectGrade: (grade: GradeLevel) => void;
  onSelectUnit: (unitId: string, initialModule?: ModuleId) => void;
  onOpenMistakes?: () => void;
}

function GradeIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'sprout': return <Sprout className={className} />;
    case 'compass': return <Compass className={className} />;
    case 'sun': return <Sun className={className} />;
    case 'rocket': return <Rocket className={className} />;
    case 'bookOpen': return <BookOpen className={className} />;
    case 'globe': return <Globe className={className} />;
    case 'graduationCap': return <GraduationCap className={className} />;
    default: return <BookOpen className={className} />;
  }
}

function getStageBadgeLabel(grade: GradeLevel): string {
  if (grade <= 4) return 'İlkokul';
  if (grade <= 7) return 'Ortaokul';
  return 'LGS Hazırlık';
}

export function HomeView({
  progress,
  learningStats: _learningStats,
  onSelectGrade,
  onSelectUnit,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const searchResults = searchCurriculum(searchQuery, 10);
  const completedModulesCount = getTotalCompletedModules(progress);

  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 sm:pt-5">
      {/* Full-width Instant Search Bar (units + vocabulary) */}
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Ünite veya kelime ara..."
          aria-label="Ünite veya kelime ara"
          className="w-full rounded-2xl border border-slate-200/80 bg-white py-3 pl-11 pr-10 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition-all focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-teal-100"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Aramayı temizle"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {searchQuery.trim().length >= 2 && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
            {searchResults.length === 0 ? (
              <div className="px-4 py-5 text-center text-sm text-slate-500">
                “{searchQuery}” için ünite veya kelime bulunamadı.
              </div>
            ) : (
              <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                {searchResults.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 px-4 py-2.5 transition-colors hover:bg-slate-50"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        onSelectUnit(
                          item.unit.id,
                          item.type === 'vocab' ? 'vocabulary' : 'grammar'
                        );
                      }}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {item.title}
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {item.subtitle} · {item.type === 'vocab' ? 'Kelime' : 'Ünite'}
                      </div>
                    </button>
                    {item.vocab && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.vocab!.en, 0.92)}
                        aria-label={`${item.vocab.en} kelimesini seslendir`}
                        className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-teal-50 hover:text-[#0F766E] cursor-pointer"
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

      {/* HERO APP UI: Trust Badge + Side-by-Side CTAs + Above-the-Fold Illustration */}
      <section aria-label="Hızlı başlangıç alanı" className="text-left">
        {/* Trust Badge */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/90 px-3 py-1 text-xs font-semibold tracking-wide text-[#0F766E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" aria-hidden="true" />
          <span>MEB Müfredatına %100 Uyumlu · 2–8. Sınıf</span>
        </div>

        {/* Equal-height side-by-side CTAs (even on mobile) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onSelectGrade(8)}
            className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#0F766E] px-2.5 py-2.5 font-display text-xs font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#115E59] hover:shadow-md min-[390px]:text-sm sm:px-5 cursor-pointer whitespace-nowrap"
          >
            <span>8. Sınıf LGS Patikası</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectGrade(5)}
            className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-2.5 py-2.5 font-display text-xs font-bold text-slate-900 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-slate-50 min-[390px]:text-sm sm:px-5 cursor-pointer whitespace-nowrap"
          >
            <span>5. Sınıftan Başla</span>
          </button>
        </div>

        {/* Illustration Showcase Card (compact so visible above the fold) */}
        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F7FA] shadow-sm sm:mt-4">
          <div className="flex w-full items-center justify-center overflow-hidden">
            <img
              src="/assets/aistudio/IMG_4640_7d1ffd70.jpeg"
              alt="Renkli öğrenme taşları, açık kitaplar, kulaklıklar, ABC blokları ve yeşil baykuş maskotlu İngilizce Akademi patikası"
              className="max-h-[290px] w-full object-contain object-center sm:max-h-[390px] lg:max-h-[420px]"
            />
          </div>
        </div>

        {/* 2x2 Live Stats & Progress Summary Card with Icons */}
        <div
          aria-label="Platform ve ilerleme özeti"
          className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:mt-5"
        >
          <div className="grid grid-cols-2 gap-px bg-slate-100">
            {/* Top Left */}
            <div className="flex items-center gap-3 bg-white px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] sm:h-11 sm:w-11">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                  Kapsanan Sınıf
                </div>
                <div className="mt-0.5 font-display text-lg font-bold tracking-tight text-slate-900 tabular-nums sm:text-2xl">
                  7 Sınıf
                </div>
              </div>
            </div>

            {/* Top Right */}
            <div className="flex items-center gap-3 bg-white px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 sm:h-11 sm:w-11">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                  MEB Ünitesi
                </div>
                <div className="mt-0.5 font-display text-lg font-bold tracking-tight text-slate-900 tabular-nums sm:text-2xl">
                  70 Ünite
                </div>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="flex items-center gap-3 bg-white px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] sm:h-11 sm:w-11">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                  Tamamlanan Modül
                </div>
                <div className="mt-0.5 font-display text-lg font-bold tracking-tight text-[#0F766E] tabular-nums sm:text-2xl">
                  {completedModulesCount}
                </div>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="flex items-center gap-3 bg-white px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706] sm:h-11 sm:w-11">
                <Zap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                  Toplam Puan
                </div>
                <div className="mt-0.5 font-display text-lg font-bold tracking-tight text-[#D97706] tabular-nums sm:text-2xl">
                  {progress.xp} XP
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Selection Section */}
      <section className="mt-10 sm:mt-12">
        <div className="mb-5">
          <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Sınıfını seç ve patikaya başla
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            2. sınıftan 8. sınıf LGS’ye kadar tüm resmi MEB üniteleri, oyunlar ve çözümlü testler hazır.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {GRADES_META.map((gradeMeta) => {
            const units = getUnitsByGrade(gradeMeta.grade);
            const pct = getGradeCompletionPercent(
              progress,
              units.map((u) => u.id)
            );
            const readyCount = getReadyUnitCountForGrade(gradeMeta.grade);
            const stageLabel = getStageBadgeLabel(gradeMeta.grade);
            const isLgs = gradeMeta.grade === 8;
            const displayTitle = isLgs ? '8. Sınıf (LGS)' : gradeMeta.title;

            return (
              <button
                key={gradeMeta.grade}
                type="button"
                onClick={() => onSelectGrade(gradeMeta.grade)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-300/90 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isLgs
                          ? 'bg-amber-50 text-[#D97706]'
                          : 'bg-teal-50 text-[#0F766E]'
                      }`}
                    >
                      <GradeIcon name={gradeMeta.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums whitespace-nowrap">
                      {readyCount} Ünite
                    </span>
                  </div>

                  <div className="mt-4">
                    <div
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isLgs ? 'text-[#D97706]' : 'text-[#0F766E]'
                      }`}
                    >
                      {stageLabel}
                    </div>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-[#0F766E]">
                      {displayTitle}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {gradeMeta.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500 tabular-nums">
                    <span>İlerleme</span>
                    <span className="font-bold text-slate-900">%{pct}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isLgs ? '#D97706' : '#0F766E',
                      }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-[#0F766E] transition-colors group-hover:text-[#115E59]">
                    <span>Patikayı Aç</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
