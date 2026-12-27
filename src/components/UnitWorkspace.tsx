import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ClipboardCheck,
  FileText,
  Headphones,
  Layers,
  Mic,
  PenLine,
  Puzzle,
  Sparkles,
  Type,
} from 'lucide-react';
import {
  getGradeMeta,
  getUnitContent,
  getUnitMeta,
  getUnitsByGrade,
  isUnitReady,
} from '@/src/data/curriculumData';
import type { ModuleId, UserProgress } from '@/src/types/curriculum';
import { MODULES, stopSpeaking } from '@/src/utils/audio';
import { getUnitCompletionPercent } from '@/src/utils/storage';
import { FillBlanksModule } from './modules/FillBlanksModule';
import { GrammarModule } from './modules/GrammarModule';
import { ListeningModule } from './modules/ListeningModule';
import { MatchingModule } from './modules/MatchingModule';
import { QuizModule } from './modules/QuizModule';
import { ReadingModule } from './modules/ReadingModule';
import { SpeakingModule } from './modules/SpeakingModule';
import { VocabularyModule } from './modules/VocabularyModule';
import { WritingModule } from './modules/WritingModule';

interface UnitWorkspaceProps {
  unitId: string;
  initialModule?: ModuleId;
  progress: UserProgress;
  onBackToRoadmap: (grade: ReturnType<typeof getGradeMeta>['grade']) => void;
  onOpenUnit: (unitId: string) => void;
  onStartUnitTest: (grade: ReturnType<typeof getGradeMeta>['grade'], unitNumber: number) => void;
  onCompleteModule: (
    unitId: string,
    moduleId: ModuleId,
    options?: { quizScore?: number; matchingSeconds?: number }
  ) => void;
  onToggleLearnedVocab: (unitId: string, vocabId: string) => void;
}

function ModuleIcon({ id, className }: { id: ModuleId; className: string }) {
  switch (id) {
    case 'grammar': return <BookOpen className={className} />;
    case 'vocabulary': return <Layers className={className} />;
    case 'matching': return <Puzzle className={className} />;
    case 'fillInBlanks': return <Type className={className} />;
    case 'listening': return <Headphones className={className} />;
    case 'speaking': return <Mic className={className} />;
    case 'reading': return <FileText className={className} />;
    case 'writing': return <PenLine className={className} />;
    case 'quiz': return <ClipboardCheck className={className} />;
  }
}

export function UnitWorkspace({
  unitId,
  initialModule = 'grammar',
  progress,
  onBackToRoadmap,
  onOpenUnit,
  onStartUnitTest,
  onCompleteModule,
  onToggleLearnedVocab,
}: UnitWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<ModuleId>(initialModule);
  const unitMeta = getUnitMeta(unitId);

  useEffect(() => {
    setActiveTab(initialModule);
    stopSpeaking();
  }, [unitId, initialModule]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  if (!unitMeta) return null;

  const gradeMeta = getGradeMeta(unitMeta.grade);
  const content = getUnitContent(unitId);
  const unitProg = progress.units[unitId] || { completedModules: {}, learnedVocabIds: [] };
  const pct = getUnitCompletionPercent(progress, unitId);

  const handleTabChange = (nextTab: ModuleId) => {
    stopSpeaking();
    setActiveTab(nextTab);
  };

  if (!content) {
    const readySiblings = getUnitsByGrade(unitMeta.grade).filter((u) => isUnitReady(u.id));
    return (
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6">
        <button
          type="button"
          onClick={() => onBackToRoadmap(unitMeta.grade)}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {gradeMeta.title} Yol Haritası
        </button>

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-10">
          <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${gradeMeta.accentSoft}`}>
            <Sparkles className={`h-7 w-7 ${gradeMeta.accentText}`} />
          </div>
          <div className="text-xs font-semibold text-slate-500">
            {gradeMeta.title} · Ünite {unitMeta.unitNumber}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {unitMeta.title} ({unitMeta.titleTr})
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
            Kazanım odağı: <span className="font-semibold text-slate-800">{unitMeta.topicFocus}</span>.
            Bu ünite için tüm 9 modülün şablonu modüler veri dosyasında hazırdır ve sonraki içerik
            aşamasında eklenmek üzere yapılandırılmıştır.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {MODULES.map((m) => (
              <span
                key={m.id}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500"
              >
                {m.number}. {m.shortLabel}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onStartUnitTest(unitMeta.grade, unitMeta.unitNumber)}
              style={{ backgroundColor: gradeMeta.accentHex }}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:opacity-90 cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" />
              Ünite Testini Çöz
            </button>
          </div>

          {readySiblings.length > 0 && (
            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="mb-3 text-xs font-semibold text-slate-600">
                Bu sınıfta hemen çalışabileceğin hazır üniteler:
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {readySiblings.map((sib) => (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => onOpenUnit(sib.id)}
                    style={{ backgroundColor: gradeMeta.accentHex }}
                    className="btn-tactile rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                  >
                    Ünite {sib.unitNumber}: {sib.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const isCompleted = (modId: ModuleId) => Boolean(unitProg.completedModules[modId]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
      {/* Breadcrumb & Progress */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onBackToRoadmap(unitMeta.grade)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {gradeMeta.title} Yol Haritası
        </button>

        <div className="flex items-center gap-3">
          <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-200 sm:w-44">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${pct}%`, backgroundColor: gradeMeta.accentHex }}
            />
          </div>
          <span className="text-xs font-bold text-slate-800 tabular-nums">%{pct}</span>
        </div>
      </div>

      {/* Unit Header */}
      <div className={`mb-6 flex flex-col justify-between gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:p-6 ${gradeMeta.accentSoft} ${gradeMeta.accentBorder}`}>
        <div className="min-w-0">
          <div className={`text-xs font-semibold ${gradeMeta.accentText}`}>
            {gradeMeta.title} · Ünite {unitMeta.unitNumber} · {unitMeta.titleTr}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {unitMeta.title}
          </h1>
          <p className="mt-1 text-sm text-slate-700">{unitMeta.topicFocus}</p>
        </div>

        <button
          type="button"
          onClick={() => onStartUnitTest(unitMeta.grade, unitMeta.unitNumber)}
          style={{ backgroundColor: gradeMeta.accentHex }}
          className="btn-tactile inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-90 cursor-pointer"
        >
          <ClipboardCheck className="h-4 w-4" />
          Ünite Testini Çöz
        </button>
      </div>

      {/* 9-Module Tab Strip (scrollable on mobile, crisp on desktop) */}
      <nav
        aria-label="Ünite Modülleri"
        className="no-scrollbar mb-6 flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5"
      >
        {MODULES.map((mod) => {
          const active = activeTab === mod.id;
          const done = isCompleted(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleTabChange(mod.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : done
                  ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {done && !active ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <ModuleIcon id={mod.id} className="h-3.5 w-3.5" />
              )}
              <span>{mod.number}. {mod.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Module Stage */}
      <div className="animate-fade-up" key={`${unitId}-${activeTab}`}>
        {activeTab === 'grammar' && (
          <GrammarModule
            content={content.grammar}
            completed={isCompleted('grammar')}
            onComplete={() => onCompleteModule(unitId, 'grammar')}
          />
        )}

        {activeTab === 'vocabulary' && (
          <VocabularyModule
            unitTitle={unitMeta.title}
            items={content.vocabulary}
            learnedVocabIds={unitProg.learnedVocabIds || []}
            completed={isCompleted('vocabulary')}
            onToggleLearned={(vocabId) => onToggleLearnedVocab(unitId, vocabId)}
            onComplete={() => onCompleteModule(unitId, 'vocabulary')}
          />
        )}

        {activeTab === 'matching' && (
          <MatchingModule
            pairs={content.matching}
            bestSeconds={unitProg.matchingBestSeconds}
            completed={isCompleted('matching')}
            onComplete={(seconds) =>
              onCompleteModule(unitId, 'matching', { matchingSeconds: seconds })
            }
          />
        )}

        {activeTab === 'fillInBlanks' && (
          <FillBlanksModule
            items={content.fillInBlanks}
            completed={isCompleted('fillInBlanks')}
            onComplete={() => onCompleteModule(unitId, 'fillInBlanks')}
          />
        )}

        {activeTab === 'listening' && (
          <ListeningModule
            content={content.listening}
            completed={isCompleted('listening')}
            onComplete={() => onCompleteModule(unitId, 'listening')}
          />
        )}

        {activeTab === 'speaking' && (
          <SpeakingModule
            items={content.speaking}
            completed={isCompleted('speaking')}
            onComplete={() => onCompleteModule(unitId, 'speaking')}
          />
        )}

        {activeTab === 'reading' && (
          <ReadingModule
            content={content.reading}
            completed={isCompleted('reading')}
            onComplete={() => onCompleteModule(unitId, 'reading')}
          />
        )}

        {activeTab === 'writing' && (
          <WritingModule
            content={content.writing}
            completed={isCompleted('writing')}
            onComplete={() => onCompleteModule(unitId, 'writing')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizModule
            grade={unitMeta.grade}
            questions={content.quiz}
            bestScore={unitProg.quizBestScore}
            completed={isCompleted('quiz')}
            onFinish={(scorePercent) =>
              onCompleteModule(unitId, 'quiz', { quizScore: scorePercent })
            }
          />
        )}
      </div>
    </div>
  );
}
