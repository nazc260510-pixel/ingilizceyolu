import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardCheck,
  Clock,
  LayoutGrid,
  Play,
  Route,
  Star,
} from 'lucide-react';
import {
  getGradeMeta,
  getUnitsByGrade,
  isUnitReady,
} from '@/src/data/curriculumData';
import { getUnitQuizQuestions, hasUnitQuiz } from '@/src/data/unitQuizData';
import { UnitIllustration } from '@/src/components/illustrations/UnitIllustration';
import type { GradeLevel, UserProgress } from '@/src/types/curriculum';
import { MODULES } from '@/src/utils/audio';
import { getGradeCompletionPercent, getUnitCompletionPercent } from '@/src/utils/storage';

interface RoadmapViewProps {
  grade: GradeLevel;
  progress: UserProgress;
  onBack: () => void;
  onSelectUnit: (unitId: string) => void;
  onStartUnitTest: (grade: GradeLevel, unitNumber: number) => void;
}

export function RoadmapView({ grade, progress, onBack, onSelectUnit, onStartUnitTest }: RoadmapViewProps) {
  const [viewMode, setViewMode] = useState<'path' | 'list'>('path');
  const gradeMeta = getGradeMeta(grade);
  const units = getUnitsByGrade(grade);
  const gradePct = getGradeCompletionPercent(progress, units.map((u) => u.id));

  // Horizontal offset pattern for Duolingo-style winding path
  const offsetPattern = [0, 48, 72, 24, -40, -68, -24, 36, 60, 0];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6">
      {/* Header row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Tüm Sınıflar
        </button>

        {/* Functional view mode switch */}
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setViewMode('path')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'path' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Route className="h-3.5 w-3.5" />
            Yol Haritası
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Ünite Listesi
          </button>
        </div>
      </div>

      {/* Grade summary banner */}
      <section className={`mb-10 rounded-3xl border p-6 sm:p-8 ${gradeMeta.accentSoft} ${gradeMeta.accentBorder}`}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className={`text-xs font-semibold ${gradeMeta.accentText}`}>
              {gradeMeta.stage} · İngilizce Öğrenme Yolu
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
              {gradeMeta.title} Yol Haritası <span className="text-lg font-semibold text-slate-500 sm:text-xl">/ Grade {gradeMeta.grade} Roadmap</span>
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-slate-700">
              {gradeMeta.description}
            </p>
          </div>
          <div className="w-full sm:w-56">
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 tabular-nums">
              <span>Sınıf Tamamlanma</span>
              <span>%{gradePct}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/80">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${gradePct}%`, backgroundColor: gradeMeta.accentHex }}
              />
            </div>
          </div>
        </div>
      </section>

      {viewMode === 'path' ? (
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 py-4">
          {units.map((unit, index) => {
            const ready = isUnitReady(unit.id);
            const pct = getUnitCompletionPercent(progress, unit.id);
            const completedCount = Object.values(progress.units[unit.id]?.completedModules || {}).filter(Boolean).length;
            const isComplete = pct === 100;
            const offset = offsetPattern[index % offsetPattern.length];

            return (
              <div key={unit.id} className="relative flex w-full flex-col items-center">
                {/* Connecting dashed path segment to next node */}
                {index < units.length - 1 && (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute top-16 h-16 w-48 overflow-visible"
                    viewBox="0 0 180 64"
                  >
                    <path
                      d={`M ${90 + offset * 0.65} 0 C ${90 + offset * 0.65} 32, ${90 + offsetPattern[(index + 1) % offsetPattern.length] * 0.65} 32, ${90 + offsetPattern[(index + 1) % offsetPattern.length] * 0.65} 64`}
                      fill="none"
                      stroke={ready ? gradeMeta.accentHex : '#CBD5E1'}
                      strokeOpacity={ready ? 0.35 : 0.7}
                      strokeWidth="4"
                      strokeDasharray={ready ? '0' : '6 6'}
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                <div
                  className="relative z-10 flex w-full max-w-md flex-col gap-2 transition-transform duration-200 sm:w-auto sm:min-w-[380px] sm:translate-x-(--node-offset)"
                  style={{ '--node-offset': `${offset}px` } as React.CSSProperties}
                >
                  <div
                    style={{
                      borderColor: ready ? gradeMeta.accentHex : '#CBD5E1',
                    }}
                    className={`rounded-2xl border bg-white p-4 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                      ready ? 'border-2' : 'border border-dashed opacity-85 hover:opacity-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectUnit(unit.id)}
                      className="group flex w-full items-center gap-4 text-left cursor-pointer"
                    >
                      {/* Illustrated topic node with compact unit badge */}
                      <div className="relative h-14 w-14 shrink-0">
                        <UnitIllustration
                          unitId={unit.id}
                          className="h-14 w-14 transition-transform duration-150 group-hover:scale-105"
                        />
                        <span
                          className={`absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white font-display text-[11px] font-bold shadow-xs ${
                            ready ? 'text-white' : 'bg-slate-200 text-slate-600'
                          }`}
                          style={{
                            backgroundColor: ready ? gradeMeta.accentHex : undefined,
                          }}
                        >
                          {isComplete ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : ready ? (
                            <span>{unit.unitNumber}</span>
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-500 tabular-nums">
                            Unit {unit.unitNumber} / Ünite {unit.unitNumber} · {ready ? `${completedCount}/${MODULES.length} modül` : 'Şablon hazır'}
                          </span>
                          <span className="text-xs font-bold text-slate-800 tabular-nums">
                            {ready ? `%${pct}` : 'Yakında'}
                          </span>
                        </div>
                        <h3 className="mt-0.5 truncate font-display text-lg font-bold text-slate-900">
                          Unit {unit.unitNumber}: {unit.title}
                        </h3>
                        <p className="truncate text-xs text-slate-600">{unit.titleTr} — {unit.topicFocus}</p>

                        {ready && (
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%`, backgroundColor: gradeMeta.accentHex }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="shrink-0 text-slate-400 transition-colors group-hover:text-slate-700">
                        {isComplete ? (
                          <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                        ) : ready ? (
                          <Play className="h-4 w-4 fill-current" style={{ color: gradeMeta.accentHex }} />
                        ) : null}
                      </div>
                    </button>

                    <div className="mt-3 flex items-center justify-end border-t border-slate-100 pt-2.5">
                      <button
                        type="button"
                        onClick={() => onStartUnitTest(grade, unit.unitNumber)}
                        style={
                          hasUnitQuiz(grade, unit.unitNumber)
                            ? { backgroundColor: gradeMeta.accentHex }
                            : undefined
                        }
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                          hasUnitQuiz(grade, unit.unitNumber)
                            ? 'text-white shadow-xs hover:opacity-90'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        Ünite Testini Çöz
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {units.map((unit) => {
            const ready = isUnitReady(unit.id);
            const pct = getUnitCompletionPercent(progress, unit.id);
            const completedCount = Object.values(progress.units[unit.id]?.completedModules || {}).filter(Boolean).length;
            const isComplete = pct === 100;
            const quizCount = getUnitQuizQuestions(grade, unit.unitNumber).length;
            const quizAvailable = quizCount > 0;
            return (
              <div
                key={unit.id}
                className={`flex flex-col rounded-2xl border bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                  ready ? gradeMeta.accentBorder : 'border-dashed border-slate-300 opacity-85 hover:opacity-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectUnit(unit.id)}
                  className="group flex flex-1 flex-col text-left cursor-pointer"
                >
                  <div className="flex w-full items-start gap-3.5">
                    <div className="relative h-12 w-12 shrink-0">
                      <UnitIllustration
                        unitId={unit.id}
                        className="h-12 w-12 transition-transform duration-150 group-hover:scale-105"
                      />
                      {isComplete && (
                        <span
                          className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-white shadow-xs"
                          style={{ backgroundColor: gradeMeta.accentHex }}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 tabular-nums">
                        <span>Unit {unit.unitNumber} / Ünite {unit.unitNumber}</span>
                        <span>{ready ? `${completedCount}/${MODULES.length} modül · %${pct}` : 'Şablon hazır'}</span>
                      </div>
                      <h3 className="mt-1 truncate font-display text-xl font-bold text-slate-900">Unit {unit.unitNumber}: {unit.title}</h3>
                      <div className="mt-0.5 truncate text-sm font-medium text-slate-600">{unit.titleTr}</div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-500">{unit.topicFocus}</p>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: ready ? gradeMeta.accentHex : '#CBD5E1',
                      }}
                    />
                  </div>
                </button>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="text-[11px] font-medium text-slate-500">
                    {quizAvailable ? `${quizCount} soruluk test hazır` : 'Test hazırlanıyor'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartUnitTest(grade, unit.unitNumber)}
                    style={quizAvailable ? { backgroundColor: gradeMeta.accentHex } : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      quizAvailable
                        ? 'text-white shadow-xs hover:opacity-90'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Ünite Testini Çöz
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
