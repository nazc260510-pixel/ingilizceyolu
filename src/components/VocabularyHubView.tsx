import { useMemo, useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { VocabularyModule } from '@/src/components/modules/VocabularyModule';
import {
  GRADES_META,
  getGradeMeta,
  getUnitContent,
  getUnitsByGrade,
} from '@/src/data/curriculumData';
import type { GradeLevel, ModuleId, UserProgress } from '@/src/types/curriculum';

interface VocabularyHubViewProps {
  progress: UserProgress;
  onToggleLearnedVocab: (unitId: string, vocabId: string) => void;
  onCompleteModule: (unitId: string, moduleId: ModuleId) => void;
  onOpenUnit: (unitId: string, initialModule?: ModuleId) => void;
}

export function VocabularyHubView({
  progress,
  onToggleLearnedVocab,
  onCompleteModule,
  onOpenUnit,
}: VocabularyHubViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(2);
  const units = useMemo(() => getUnitsByGrade(selectedGrade), [selectedGrade]);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(units[0]?.id || 'g2-u1');

  const activeUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) || units[0],
    [units, selectedUnitId]
  );

  const gradeMeta = getGradeMeta(selectedGrade);
  const content = activeUnit ? getUnitContent(activeUnit.id) : undefined;
  const unitProg = activeUnit ? progress.units[activeUnit.id] : undefined;
  const learnedIds = unitProg?.learnedVocabIds || [];
  const isCompleted = Boolean(unitProg?.completedModules?.vocabulary);

  const handleGradeChange = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    const nextUnits = getUnitsByGrade(grade);
    if (nextUnits.length > 0) {
      setSelectedUnitId(nextUnits[0].id);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Layers className="h-4 w-4" />
            <span>İnteraktif Kelime Çalışması</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Kelime Kartları (Vocabulary)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sınıf ve ünite seçerek sesli 3D İngilizce–Türkçe kelime kartlarıyla çalış, öğrendiklerini işaretle.
          </p>
        </div>

        {activeUnit && (
          <button
            type="button"
            onClick={() => onOpenUnit(activeUnit.id, 'grammar')}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <span>Ünite Sayfasına Git</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Grade selector */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Sınıf Seç
        </div>
        <div className="flex flex-wrap gap-2">
          {GRADES_META.map((meta) => {
            const active = meta.grade === selectedGrade;
            return (
              <button
                key={meta.grade}
                type="button"
                onClick={() => handleGradeChange(meta.grade)}
                style={active ? { backgroundColor: meta.accentHex, borderColor: meta.accentHex } : undefined}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? 'text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {meta.grade === 8 ? '8. Sınıf (LGS)' : meta.title}
              </button>
            );
          })}
        </div>

        <div className="mt-4 mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          2. Ünite Seç ({gradeMeta.title})
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {units.map((u) => {
            const isSelected = u.id === activeUnit?.id;
            const vocabCount = getUnitContent(u.id)?.vocabulary.length || 0;
            const learnedCount = progress.units[u.id]?.learnedVocabIds?.length || 0;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedUnitId(u.id)}
                className={`flex flex-col rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                  <span className={isSelected ? 'text-emerald-700' : 'text-slate-500'}>
                    Ünite {u.unitNumber}
                  </span>
                  <span className="tabular-nums text-slate-400">
                    {learnedCount}/{vocabCount}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-xs font-semibold">{u.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Unit Flashcard Module */}
      {activeUnit && content && content.vocabulary.length > 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-5 border-b border-slate-100 pb-4">
            <div className={`text-xs font-bold ${gradeMeta.accentText}`}>
              {gradeMeta.title} · Ünite {activeUnit.unitNumber}
            </div>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">
              {activeUnit.title} — {activeUnit.titleTr}
            </h2>
          </div>

          <VocabularyModule
            key={activeUnit.id}
            unitTitle={`${selectedGrade}-sinif-unite-${activeUnit.unitNumber}-${activeUnit.title}`}
            items={content.vocabulary}
            learnedVocabIds={learnedIds}
            completed={isCompleted}
            onToggleLearned={(vocabId) => onToggleLearnedVocab(activeUnit.id, vocabId)}
            onComplete={() => onCompleteModule(activeUnit.id, 'vocabulary')}
          />
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          Bu ünite için henüz kelime kartı bulunmuyor.
        </div>
      )}
    </div>
  );
}
