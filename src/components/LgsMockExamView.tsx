import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ShareResultCard } from '@/src/components/ShareResultCard';
import { TutoringSupportCard } from '@/src/components/TutoringSupportCard';
import { QuestionStimulus } from '@/src/components/UnitTestView';
import { getUnitsByGrade } from '@/src/data/curriculumData';
import {
  getUnitQuizQuestions,
  type UnitQuizQuestion,
} from '@/src/data/unitQuizData';
import { playTone } from '@/src/utils/soundFx';

export interface LgsMockItem {
  question: UnitQuizQuestion;
  unitNumber: number;
  unitTitle: string;
}

interface LgsMockExamViewProps {
  onCompleteExam: (
    items: LgsMockItem[],
    answers: Record<number, number>,
    correctCount: number,
    wrongCount: number
  ) => void;
  onOpenMistakes: () => void;
  onOpenContact: () => void;
  onCelebrate: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const EXAM_DURATION_SECONDS = 20 * 60; // 20:00

function generateLgsMockExam(): LgsMockItem[] {
  const grade8Units = getUnitsByGrade(8);
  const items: LgsMockItem[] = [];

  for (let u = 1; u <= 10; u += 1) {
    const pool = getUnitQuizQuestions(8, u);
    if (pool.length === 0) continue;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const meta = grade8Units.find((unit) => unit.unitNumber === u);
    items.push({
      question: picked,
      unitNumber: u,
      unitTitle: meta?.title || `Unit ${u}`,
    });
  }

  return items;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function LgsMockExamView({
  onCompleteExam,
  onOpenMistakes,
  onOpenContact,
  onCelebrate,
}: LgsMockExamViewProps) {
  const [items, setItems] = useState<LgsMockItem[]>(() => generateLgsMockExam());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [finished, setFinished] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  const itemsRef = useRef(items);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const finishExam = useCallback(
    (isTimeout: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const currentItems = itemsRef.current;
      const currentAnswers = answersRef.current;

      let correctCount = 0;
      let wrongCount = 0;
      currentItems.forEach((item, idx) => {
        const picked = currentAnswers[idx];
        if (typeof picked === 'number') {
          if (picked === item.question.correctIndex) {
            correctCount += 1;
          } else {
            wrongCount += 1;
          }
        }
      });

      setTimedOut(isTimeout);
      setFinished(true);
      setConfirmFinish(false);
      onCompleteExam(currentItems, currentAnswers, correctCount, wrongCount);
      if (correctCount >= 6) {
        onCelebrate();
      }
      playTone(correctCount >= 6 ? 'complete' : 'wrong');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onCompleteExam, onCelebrate]
  );

  // Live 20:00 countdown timer
  useEffect(() => {
    if (finished) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [finished]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (!finished && timeLeft === 0) {
      finishExam(true);
    }
  }, [timeLeft, finished, finishExam]);

  const handleRestart = () => {
    submittedRef.current = false;
    const freshItems = generateLgsMockExam();
    setItems(freshItems);
    itemsRef.current = freshItems;
    setAnswers({});
    answersRef.current = {};
    setCurrentIndex(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    setFinished(false);
    setTimedOut(false);
    setConfirmFinish(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const results = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    items.forEach((item, idx) => {
      const picked = answers[idx];
      if (typeof picked !== 'number') {
        blank += 1;
      } else if (picked === item.question.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const net = Math.max(0, correct - wrong / 3);
    const percent = items.length > 0 ? Math.round((correct / items.length) * 100) : 0;
    const elapsedSeconds = Math.max(0, EXAM_DURATION_SECONDS - timeLeft);

    return { correct, wrong, blank, net, percent, elapsedSeconds };
  }, [items, answers, timeLeft]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = items.length;
  const currentItem = items[currentIndex];

  // ---------------- RESULT SCREEN ----------------
  if (finished) {
    return (
      <div className="mx-auto max-w-4xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {timedOut && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-semibold text-amber-950"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
            <span>
              20 dakikalık sınav süresi doldu. Cevapladığın sorular üzerinden LGS sonucun otomatik hesaplandı.
            </span>
          </div>
        )}

        <section className="animate-pop rounded-3xl border-2 border-emerald-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Trophy className="h-8 w-8 text-amber-500" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              8. Sınıf LGS Mini Deneme Sınavı
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
              Sınav Sonuç Raporu
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Tamamlanma süresi:{' '}
              <strong className="text-slate-900 tabular-nums">
                {formatTimer(results.elapsedSeconds)}
              </strong>{' '}
              · Yanlış cevapların otomatik olarak{' '}
              <strong className="text-slate-900">Hata Defterim</strong> bölümüne eklendi.
            </p>
          </div>

          {/* Net / Yanlış Summary Table */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-center text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Doğru</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Yanlış</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Boş</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">LGS Net</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Başarı</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white font-display text-2xl font-bold tabular-nums">
                    <td className="px-4 py-4 text-emerald-700">{results.correct}</td>
                    <td className="px-4 py-4 text-rose-600">{results.wrong}</td>
                    <td className="px-4 py-4 text-slate-500">{results.blank}</td>
                    <td className="bg-emerald-50/70 px-4 py-4 text-emerald-800">
                      {results.net.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-slate-900">%{results.percent}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-center text-xs font-medium text-slate-600">
              LGS puan hesaplama kuralına göre 3 yanlış 1 doğruyu götürür (Net = Doğru − Yanlış / 3).
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Yeni Deneme Başlat</span>
            </button>

            <button
              type="button"
              onClick={onOpenMistakes}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-slate-800 cursor-pointer"
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>Hata Defterime Git</span>
            </button>
          </div>
        </section>

        {/* Detailed Turkish Solutions */}
        <section className="mt-8">
          <h2 className="mb-4 font-display text-xl font-bold text-slate-900">
            Detaylı Türkçe Çözümler ({totalCount} Soru)
          </h2>
          <div className="space-y-4">
            {items.map((item, idx) => {
              const picked = answers[idx];
              const isBlank = typeof picked !== 'number';
              const isCorrect = !isBlank && picked === item.question.correctIndex;

              return (
                <article
                  key={`${item.question.id}-${idx}`}
                  className={`rounded-2xl border-2 bg-white p-5 shadow-xs ${
                    isCorrect
                      ? 'border-emerald-200'
                      : isBlank
                      ? 'border-slate-200'
                      : 'border-rose-200'
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                        Soru {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-600">
                        Ünite {item.unitNumber} · {item.unitTitle}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        ({item.question.topic})
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800'
                          : isBlank
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Doğru</span>
                        </>
                      ) : isBlank ? (
                        <span>Boş Bırakıldı</span>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Yanlış</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="whitespace-pre-line text-sm font-bold leading-relaxed text-slate-900 sm:text-base">
                    {item.question.question}
                  </p>

                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                    <div
                      className={`rounded-xl px-3.5 py-2 font-semibold ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900'
                          : isBlank
                          ? 'bg-slate-50 text-slate-600'
                          : 'bg-rose-50 text-rose-900'
                      }`}
                    >
                      Senin Cevabın:{' '}
                      {isBlank
                        ? '— (Boş)'
                        : `${OPTION_LETTERS[picked]}) ${item.question.options[picked]}`}
                    </div>
                    <div className="rounded-xl bg-emerald-50 px-3.5 py-2 font-semibold text-emerald-900">
                      Doğru Cevap: {OPTION_LETTERS[item.question.correctIndex]}){' '}
                      {item.question.options[item.question.correctIndex]}
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                    <strong className="text-slate-900">Türkçe Çözüm: </strong>
                    {item.question.explanationTr}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <ShareResultCard
          title="İngilizce Akademi · LGS Mini Deneme Sonucum"
          summaryLine={`LGS Net: ${results.net.toFixed(2)} · ${results.correct} doğru, ${results.wrong} yanlış, ${results.blank} boş (%${results.percent})`}
          shareText={`İngilizce Akademi LGS Mini Deneme Sınavı sonucum: ${results.net.toFixed(2)} Net! (${results.correct} doğru, ${results.wrong} yanlış, ${results.blank} boş · Süre: ${formatTimer(results.elapsedSeconds)})`}
        />

        <TutoringSupportCard onOpenContact={onOpenContact} />
      </div>
    );
  }

  // ---------------- ACTIVE EXAM SCREEN ----------------
  if (!currentItem) {
    return null;
  }

  const pickedOption = answers[currentIndex];
  const isCriticalTime = timeLeft <= 60;
  const isWarningTime = timeLeft <= 300 && !isCriticalTime;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-5 sm:px-6 sm:pt-7">
      {/* Top sticky exam control bar */}
      <div className="sticky top-16 z-20 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            8. Sınıf · Karma Sınav Provası
          </div>
          <h1 className="truncate font-display text-base font-bold text-slate-900 sm:text-lg">
            LGS Mini Deneme Sınavı
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            aria-label="Kalan sınav süresi"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-display text-sm font-bold tabular-nums ${
              isCriticalTime
                ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse'
                : isWarningTime
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-slate-50 text-slate-900'
            }`}
          >
            <Clock className="h-4 w-4 shrink-0" />
            <span>{formatTimer(timeLeft)}</span>
          </div>

          <div className="hidden rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 tabular-nums sm:block">
            {answeredCount} / {totalCount} İşaretlendi
          </div>

          <button
            type="button"
            onClick={() => {
              if (answeredCount < totalCount) {
                setConfirmFinish(true);
              } else {
                finishExam(false);
              }
            }}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 sm:text-sm cursor-pointer"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Sınavı Bitir</span>
          </button>
        </div>
      </div>

      {/* Inline confirm banner when finishing with unanswered questions */}
      {confirmFinish && (
        <div
          role="dialog"
          aria-label="Sınavı bitirme onayı"
          className="mb-5 flex flex-col justify-between gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center"
        >
          <div className="text-sm font-semibold text-amber-950">
            Henüz <strong>{totalCount - answeredCount} soru</strong> boş görünüyor. Sınavı şimdi bitirmek ister misin?
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmFinish(false)}
              className="rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 cursor-pointer"
            >
              Sınava Dön
            </button>
            <button
              type="button"
              onClick={() => finishExam(false)}
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Evet, Sınavı Bitir
            </button>
          </div>
        </div>
      )}

      {/* Question number quick-jump strip */}
      <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Soru numaraları">
        {items.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = typeof answers[idx] === 'number';
          return (
            <button
              key={`${item.question.id}-nav`}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs font-bold tabular-nums transition-all cursor-pointer ${
                isCurrent
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                  : isAnswered
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
        <span className="ml-auto text-xs font-semibold text-slate-500 tabular-nums sm:hidden">
          {answeredCount} / {totalCount} İşaretlendi
        </span>
      </div>

      {/* Question card */}
      <article
        key={currentItem.question.id}
        className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-bold text-slate-900">
              Soru {currentIndex + 1} / {totalCount}
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              Ünite {currentItem.unitNumber} · {currentItem.unitTitle}
            </span>
          </div>
          {currentItem.question.badge && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {currentItem.question.badge}
            </span>
          )}
        </div>

        <QuestionStimulus question={currentItem.question} />

        <h2 className="whitespace-pre-line font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {currentItem.question.question}
        </h2>

        <div className="mt-5 space-y-3" role="radiogroup" aria-label="Cevap şıkları">
          {currentItem.question.options.map((opt, optIdx) => {
            const isSelected = pickedOption === optIdx;
            return (
              <button
                key={`${currentItem.question.id}-opt-${optIdx}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [currentIndex]: optIdx }));
                }}
                className={`flex w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left text-base font-semibold transition-all sm:px-5 sm:text-lg cursor-pointer ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>

        {typeof pickedOption === 'number' && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setAnswers((prev) => {
                  const next = { ...prev };
                  delete next[currentIndex];
                  return next;
                });
              }}
              className="text-xs font-semibold text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline cursor-pointer"
            >
              Bu sorudaki işareti temizle (boş bırak)
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
              currentIndex === 0
                ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Önceki Soru</span>
          </button>

          {currentIndex < totalCount - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(totalCount - 1, i + 1))}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <span>Sonraki Soru</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (answeredCount < totalCount) {
                  setConfirmFinish(true);
                } else {
                  finishExam(false);
                }
              }}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Flag className="h-4 w-4" />
              <span>Sınavı Bitir ve Neti Gör</span>
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
