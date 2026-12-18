import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Globe,
  GraduationCap,
  Rocket,
  Search,
  Sprout,
  Sun,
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
import { getGradeCompletionPercent } from '@/src/utils/storage';

interface HomeViewProps {
  progress: UserProgress;
  onSelectGrade: (grade: GradeLevel) => void;
  onSelectUnit: (unitId: string, initialModule?: ModuleId) => void;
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

export function HomeView({ progress, onSelectGrade, onSelectUnit }: HomeViewProps) {
  const [mobileQuery, setMobileQuery] = useState('');
  const mobileResults = searchCurriculum(mobileQuery, 8);

  const totalCompletedModules = Object.values(progress.units).reduce(
    (sum, u) => sum + Object.values(u.completedModules || {}).filter(Boolean).length,
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
      {/* Mobile search bar (header hides search on narrow viewports) */}
      <div className="relative mb-6 md:hidden">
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

      {/* Hero Split */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="mb-3 text-xs font-semibold text-emerald-700">
            MEB Müfredatına %100 Uyumlu · 2–8. Sınıf
          </div>
          <h1
            className="font-display font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', lineHeight: 1.08, textWrap: 'balance' }}
          >
            İngilizceyi oyun gibi, adım adım öğren.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            2. sınıftan LGS’ye kadar 70 MEB ünitesi tek bir patikada. Konu anlatımı, 3D sesli kartlar,
            eşleştirme oyunları, dinleme, konuşma, okuma, yazma ve sınav formatında testlerle her gün
            puan topla ve serini koru.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectGrade(8)}
              className="btn-tactile flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>8. Sınıf LGS Patikası</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectGrade(5)}
              className="btn-tactile flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>5. Sınıftan Başla</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[240px] overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F7F9FC]">
            <img
              src="/src/assets/images/hero_learning_path_1797616599007.jpg"
              alt="Adım adım İngilizce öğrenme patikası illüstrasyonu"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-width compact progress summary strip */}
      <section className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-4">
        <div>
          <div className="text-xs font-medium text-slate-500">Kapsanan Sınıf</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">7 Sınıf</div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">MEB Ünitesi</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">70 Ünite</div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">Tamamlanan Modül</div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            {totalCompletedModules}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">Toplam Puan</div>
          <div className="mt-1 font-display text-2xl font-bold text-amber-600 tabular-nums">
            {progress.xp} XP
          </div>
        </div>
      </section>

      {/* Grade Selection Cards */}
      <section className="mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Sınıfını seç ve patikaya başla
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Her sınıfta 10 resmi MEB ünitesi bulunur. 2. sınıftan 8. sınıfa tüm 70 ünite (70/70) ve LGS formatlı 8. sınıf testleri eksiksiz hazır.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GRADES_META.map((gradeMeta) => {
            const units = getUnitsByGrade(gradeMeta.grade);
            const pct = getGradeCompletionPercent(
              progress,
              units.map((u) => u.id)
            );
            const readyCount = getReadyUnitCountForGrade(gradeMeta.grade);

            return (
              <button
                key={gradeMeta.grade}
                type="button"
                onClick={() => onSelectGrade(gradeMeta.grade)}
                className={`group flex flex-col rounded-2xl border bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${gradeMeta.accentBorder}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${gradeMeta.accentSoft}`}>
                    <GradeIcon name={gradeMeta.iconName} className={`h-6 w-6 ${gradeMeta.accentText}`} />
                  </div>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {readyCount}/10 hazır içerik
                  </span>
                </div>

                <div className="mt-4">
                  <div className={`text-xs font-semibold ${gradeMeta.accentText}`}>{gradeMeta.stage}</div>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                    {gradeMeta.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {gradeMeta.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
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
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
