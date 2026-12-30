import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { QuestionStimulus } from '@/src/components/UnitTestView';
import { getGradeMeta, getUnitMeta } from '@/src/data/curriculumData';
import type { GradeLevel } from '@/src/types/curriculum';
import type { MistakeEntry } from '@/src/utils/learningStore';
import { playTone } from '@/src/utils/soundFx';

interface MistakesNotebookViewProps {
  mistakes: MistakeEntry[];
  onResolveMistake: (questionId: string) => void;
  onClearAllMistakes: () => void;
  onOpenUnitTest: (grade: GradeLevel, unitNumber: number) => void;
  onGoClasses: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function MistakesNotebookView({
  mistakes,
  onResolveMistake,
  onClearAllMistakes,
  onOpenUnitTest,
  onGoClasses,
}: MistakesNotebookViewProps) {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    mistakes.forEach((m) => set.add(m.topic));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [mistakes]);

  const filtered = useMemo(() => {
    return mistakes.filter((m) => {
      if (gradeFilter !== 'all' && m.grade !== gradeFilter) return false;
      if (topicFilter !== 'all' && m.topic !== topicFilter) return false;
      return true;
    });
  }, [mistakes, gradeFilter, topicFilter]);

  const handleOpenQuestion = (id: string) => {
    if (activeId === id) {
      setActiveId(null);
      setPickedOption(null);
      setChecked(false);
    } else {
      setActiveId(id);
      setPickedOption(null);
      setChecked(false);
    }
  };

  const handleCheckRetry = (entry: MistakeEntry) => {
    if (pickedOption === null) return;
    setChecked(true);
    if (pickedOption === entry.correctIndex) {
      playTone('correct');
    } else {
      playTone('wrong');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600">
            <BookOpenCheck className="h-4 w-4" />
            <span>Kişisel Tekrar Alanı</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Hata Defterim <span className="text-base font-semibold text-slate-500 sm:text-lg">/ Mistakes Notebook</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Testlerde yanlış cevapladığın sorular otomatik olarak buraya kaydedilir. Tekrar çözüp doğrulayarak listeden çıkarabilirsin.
          </p>
        </div>

        {mistakes.length > 0 && (
          <button
            type="button"
            onClick={onClearAllMistakes}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Tümünü Temizle</span>
          </button>
        )}
      </div>

      {mistakes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-emerald-300 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Sparkles className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Hata Defterin Tertemiz!
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Henüz kaydedilmiş yanlış sorun yok. Ünite testlerini çözdüğünde yanlış yaptığın sorular otomatik olarak burada birikecek.
          </p>
          <button
            type="button"
            onClick={onGoClasses}
            className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <span>Ünite Testlerine Git</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2">
              <label htmlFor="mistake-grade-filter" className="text-xs font-bold text-slate-500">
                Sınıf:
              </label>
              <select
                id="mistake-grade-filter"
                value={gradeFilter}
                onChange={(e) =>
                  setGradeFilter(
                    e.target.value === 'all' ? 'all' : (Number(e.target.value) as GradeLevel)
                  )
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
              >
                <option value="all">Tüm Sınıflar</option>
                {[2, 3, 4, 5, 6, 7, 8].map((g) => (
                  <option key={g} value={g}>
                    {g}. Sınıf
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="mistake-topic-filter" className="text-xs font-bold text-slate-500">
                Konu:
              </label>
              <select
                id="mistake-topic-filter"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
              >
                <option value="all">Tüm Konular</option>
                {availableTopics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <span className="ml-auto text-xs font-semibold text-slate-500 tabular-nums">
              {filtered.length} soru listeleniyor
            </span>
          </div>

          <div className="space-y-4">
            {filtered.map((entry) => {
              const gradeMeta = getGradeMeta(entry.grade);
              const isOpen = activeId === entry.id;
              const isRetryCorrect = checked && pickedOption === entry.correctIndex;

              return (
                <article
                  key={entry.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span
                          className={`rounded-md px-2 py-0.5 border ${gradeMeta.accentSoft} ${gradeMeta.accentText} ${gradeMeta.accentBorder}`}
                        >
                          {gradeMeta.title} · Unit {entry.unitNumber}{getUnitMeta(`g${entry.grade}-u${entry.unitNumber}`) ? `: ${getUnitMeta(`g${entry.grade}-u${entry.unitNumber}`)!.title} / ${getUnitMeta(`g${entry.grade}-u${entry.unitNumber}`)!.titleTr}` : ''}
                        </span>
                        <span className="rounded-md bg-rose-50 px-2 py-0.5 text-rose-700 border border-rose-200">
                          {entry.topic}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-base font-bold text-slate-900 sm:text-lg">
                        {entry.question}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenQuestion(entry.id)}
                        className="btn-tactile rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                      >
                        {isOpen ? 'Kapat' : 'Tekrar Çöz'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5">
                      <QuestionStimulus question={entry} />

                      <div className="space-y-2.5">
                        {entry.options.map((opt, idx) => {
                          const isSelected = pickedOption === idx;
                          const showRight = checked && idx === entry.correctIndex;
                          const showWrong = checked && isSelected && idx !== entry.correctIndex;

                          let cls =
                            'border-slate-200 bg-white text-slate-800 hover:border-slate-300 cursor-pointer';
                          if (showRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                          else if (showWrong) cls = 'border-rose-500 bg-rose-50 text-rose-950';
                          else if (isSelected)
                            cls = 'border-emerald-500 bg-emerald-50/50 text-slate-950';

                          return (
                            <button
                              key={`${entry.id}-retry-${idx}`}
                              type="button"
                              disabled={checked}
                              onClick={() => setPickedOption(idx)}
                              className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors ${cls}`}
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${
                                  showRight
                                    ? 'bg-emerald-600 text-white'
                                    : showWrong
                                    ? 'bg-rose-600 text-white'
                                    : isSelected
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span className="flex-1">{opt}</span>
                              {showRight && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                              {showWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                            </button>
                          );
                        })}
                      </div>

                      {checked && (
                        <div
                          className={`mt-4 rounded-xl border-2 p-4 text-sm ${
                            isRetryCorrect
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                              : 'border-rose-300 bg-rose-50 text-rose-950'
                          }`}
                        >
                          <div className="font-display font-bold">
                            {isRetryCorrect
                              ? 'Harika! Doğru Cevapladın'
                              : `Doğru Cevap: ${OPTION_LETTERS[entry.correctIndex]}) ${entry.options[entry.correctIndex]}`}
                          </div>
                          <p className="mt-1.5 leading-relaxed">{entry.explanationTr}</p>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        {!checked ? (
                          <button
                            type="button"
                            disabled={pickedOption === null}
                            onClick={() => handleCheckRetry(entry)}
                            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold ${
                              pickedOption !== null
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Cevabı Kontrol Et</span>
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center gap-2">
                            {isRetryCorrect ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onResolveMistake(entry.id);
                                  setActiveId(null);
                                  setPickedOption(null);
                                  setChecked(false);
                                }}
                                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Öğrendim, Defterden Kaldır</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setPickedOption(null);
                                  setChecked(false);
                                }}
                                className="btn-tactile rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                              >
                                Yeniden Dene
                              </button>
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenUnitTest(entry.grade, entry.unitNumber)}
                          className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                        >
                          Ünite Testine Git →
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
