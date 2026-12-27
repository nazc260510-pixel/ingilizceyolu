import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  Rocket,
  Search,
  Sprout,
  Sun,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import {
  GRADES_META,
  getReadyUnitCountForGrade,
  getUnitsByGrade,
  searchCurriculum,
} from '@/src/data/curriculumData';
import type { GradeLevel, ModuleId, UserProgress } from '@/src/types/curriculum';
import { speakEnglish } from '@/src/utils/audio';
import type { LearningStats } from '@/src/utils/learningStore';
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

export function HomeView({
  progress,
  learningStats,
  onSelectGrade,
  onSelectUnit,
  onOpenMistakes,
}: HomeViewProps) {
  const [mobileQuery, setMobileQuery] = useState('');
  const mobileResults = searchCurriculum(mobileQuery, 8);

  const accuracy =
    learningStats.totalSolved > 0
      ? Math.round((learningStats.totalCorrect / learningStats.totalSolved) * 100)
      : 0;
  const mistakeCount = learningStats.mistakes.length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      {/* Mobile search bar (header hides search on narrow viewports) */}
      <div className="relative mb-5 md:hidden">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={mobileQuery}
          onChange={(e) => setMobileQuery(e.target.value)}
          placeholder="Ünite veya kelime ara..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        {mobileQuery.trim().length >= 2 && (
          <div className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            {mobileResults.length === 0 ? (
              <div className="px-4 py-4 text-sm text-slate-500">Sonuç bulunamadı.</div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {mobileResults.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileQuery('');
                        onSelectUnit(item.unit.id, item.type === 'vocab' ? 'vocabulary' : 'grammar');
                      }}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="truncate text-sm font-semibold text-slate-900">{item.title}</div>
                      <div className="text-xs text-slate-500">{item.subtitle}</div>
                    </button>
                    {item.vocab && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.vocab!.en, 0.92)}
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

      {/* Top 3 Compact Side-by-Side Stat Cards */}
      <section aria-label="Genel istatistikler" className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">Çözülen Soru</div>
            <div className="mt-0.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {learningStats.totalSolved}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-emerald-200/80 bg-white px-5 py-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">Genel Başarı</div>
            <div className="mt-0.5 font-display text-2xl font-bold text-emerald-600 tabular-nums">
              %{accuracy}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenMistakes}
          className={`flex items-center gap-4 rounded-2xl border bg-white px-5 py-4 text-left shadow-xs transition-all ${
            mistakeCount > 0
              ? 'border-rose-200/90 hover:border-rose-300 hover:shadow-sm cursor-pointer'
              : 'border-slate-200/90 hover:border-slate-300 cursor-pointer'
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              mistakeCount > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
            }`}
          >
            <BookOpenCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">Hata Defteri</div>
            <div
              className={`mt-0.5 font-display text-2xl font-bold tabular-nums ${
                mistakeCount > 0 ? 'text-rose-600' : 'text-slate-900'
              }`}
            >
              {mistakeCount}
            </div>
          </div>
        </button>
      </section>

      {/* Grade Selection Section */}
      <section className="mt-8">
        <div className="mb-5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Sınıfını Seç ve Çalışmaya Başla
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            2. sınıftan 8. sınıf LGS’ye kadar tüm resmi MEB üniteleri ve çözümlü testler seni bekliyor.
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
            const displayTitle =
              gradeMeta.grade === 8 ? '8. Sınıf (LGS)' : gradeMeta.title;

            return (
              <button
                key={gradeMeta.grade}
                type="button"
                onClick={() => onSelectGrade(gradeMeta.grade)}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${gradeMeta.accentBorder}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${gradeMeta.accentSoft}`}
                    >
                      <GradeIcon
                        name={gradeMeta.iconName}
                        className={`h-5 w-5 ${gradeMeta.accentText}`}
                      />
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                      {readyCount} Ünite
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className={`text-[11px] font-bold uppercase tracking-wider ${gradeMeta.accentText}`}>
                      {gradeMeta.stage}
                    </div>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {displayTitle}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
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
                        backgroundColor: gradeMeta.accentHex,
                      }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-slate-600 group-hover:text-emerald-700 transition-colors">
                    <span>Üniteleri Aç</span>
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
