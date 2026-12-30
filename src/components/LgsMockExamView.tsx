import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  ChefHat,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Flag,
  GraduationCap,
  Layers,
  MapPin,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ShareResultCard } from '@/src/components/ShareResultCard';
import { TutoringSupportCard } from '@/src/components/TutoringSupportCard';
import { QuestionStimulus } from '@/src/components/UnitTestView';
import {
  LGS_MOCK_EXAMS,
  loadLgsExamResults,
  saveLgsExamResult,
  type LgsExamQuestionItem,
  type LgsExamResultRecord,
  type LgsMockExamDefinition,
} from '@/src/data/lgsMockExamsData';
import { getUnitMeta } from '@/src/data/curriculumData';
import type { UnitQuizQuestion } from '@/src/data/unitQuizData';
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
const EXAM_DURATION_SECONDS = 15 * 60; // 15:00

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function LgsVisualStimulus({ item }: { item: LgsExamQuestionItem }) {
  const card = item.visualCard;

  if (!card) {
    return <QuestionStimulus question={item.question} />;
  }

  // 1. Survey / Percentage Bar Chart
  if (card.kind === 'chart' && card.chartBars) {
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="border-b border-slate-100 bg-slate-900 px-5 py-3.5 text-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            {card.eyebrow}
          </div>
          <h3 className="mt-0.5 font-display text-lg font-bold">{card.title}</h3>
          {card.subtitle && <p className="mt-0.5 text-xs text-slate-300">{card.subtitle}</p>}
        </div>
        <div className="space-y-3.5 p-5">
          {card.chartBars.map((bar) => (
            <div key={bar.label}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="font-semibold text-slate-800">{bar.label}</span>
                <span className="font-display font-bold text-slate-900 tabular-nums">
                  {bar.percent}%
                </span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${bar.percent}%`, backgroundColor: bar.colorHex }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Poster / Invitation Flyer
  if (card.kind === 'poster') {
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border-2 border-dashed border-amber-300 bg-gradient-to-br from-amber-50 via-orange-50/40 to-white p-5 sm:p-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-amber-800">
            {card.eyebrow}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            {card.title}
          </h3>
          {card.subtitle && (
            <p className="mt-1 text-sm font-medium text-slate-600">{card.subtitle}</p>
          )}
        </div>

        {card.details && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl bg-white/95 p-4 text-sm text-slate-800 ring-1 ring-amber-200/80 sm:grid-cols-2">
            {card.details.map((d) => (
              <div
                key={d.label}
                className={`flex items-start gap-2 ${
                  d.label === 'Activities' ? 'sm:col-span-2' : ''
                }`}
              >
                {d.label === 'Date' && <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />}
                {d.label === 'Time' && <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />}
                {d.label === 'Place' && <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />}
                {d.label !== 'Date' && d.label !== 'Time' && d.label !== 'Place' && (
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <div>
                  <span className="font-bold text-slate-900">{d.label}: </span>
                  <span>{d.value}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {card.note && (
          <p className="mt-3 text-center text-xs font-semibold italic text-slate-600">
            {card.note}
          </p>
        )}
      </div>
    );
  }

  // 3. Recipe / Menu Card
  if (card.kind === 'recipe') {
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/60 via-white to-teal-50/40 p-5 sm:p-6">
        <div className="flex items-start gap-3 border-b border-emerald-100 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <ChefHat className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              {card.eyebrow}
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {card.title}
            </h3>
            {card.subtitle && <p className="mt-0.5 text-xs font-medium text-slate-600">{card.subtitle}</p>}
          </div>
        </div>

        {card.details && (
          <div className="mt-4 space-y-2">
            {card.details.map((d) => (
              <div key={d.label} className="rounded-xl bg-white p-3 text-sm ring-1 ring-emerald-100">
                <span className="font-bold text-emerald-900">{d.label}: </span>
                <span className="text-slate-700">{d.value}</span>
              </div>
            ))}
          </div>
        )}

        {card.steps && (
          <div className="mt-3 rounded-xl bg-white p-3.5 ring-1 ring-emerald-100">
            <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
              Preparation Steps
            </div>
            <div className="space-y-1.5 text-sm text-slate-700">
              {card.steps.map((step) => (
                <p key={step}>{step}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 4. Scenario Card
  if (card.kind === 'scenario') {
    return (
      <div className="mb-5 rounded-2xl border border-indigo-200 bg-indigo-50/45 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <FileSpreadsheet className="h-4 w-4" />
          <span>{card.eyebrow}</span>
        </div>
        <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
          {card.title}
        </h3>
        {card.subtitle && (
          <p className="mt-2 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
            {card.subtitle}
          </p>
        )}
      </div>
    );
  }

  // 5. Fallback / Table Card
  return <QuestionStimulus question={item.question} />;
}

export function LgsMockExamView({
  onCompleteExam,
  onOpenMistakes,
  onOpenContact,
  onCelebrate,
}: LgsMockExamViewProps) {
  const [examResults, setExamResults] = useState<Record<string, LgsExamResultRecord>>(() =>
    loadLgsExamResults()
  );
  const [activeExamId, setActiveExamId] = useState<LgsMockExamDefinition['id'] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [showTimer, setShowTimer] = useState(true);
  const [finished, setFinished] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);

  const activeExam = useMemo(
    () => LGS_MOCK_EXAMS.find((e) => e.id === activeExamId) ?? null,
    [activeExamId]
  );

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const startExam = (examId: LgsMockExamDefinition['id']) => {
    submittedRef.current = false;
    setActiveExamId(examId);
    setCurrentIndex(0);
    setAnswers({});
    answersRef.current = {};
    setTimeLeft(EXAM_DURATION_SECONDS);
    setShowTimer(true);
    setFinished(false);
    setTimedOut(false);
    setConfirmFinish(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitToHub = () => {
    submittedRef.current = false;
    setActiveExamId(null);
    setFinished(false);
    setConfirmFinish(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishExam = useCallback(
    (isTimeout: boolean) => {
      if (submittedRef.current || !activeExam) return;
      submittedRef.current = true;

      const currentAnswers = answersRef.current;
      let correctCount = 0;
      let wrongCount = 0;
      let blankCount = 0;

      const lgsItems: LgsMockItem[] = activeExam.questions.map((item, idx) => {
        const picked = currentAnswers[idx];
        if (typeof picked !== 'number') {
          blankCount += 1;
        } else if (picked === item.question.correctIndex) {
          correctCount += 1;
        } else {
          wrongCount += 1;
        }
        return {
          question: item.question,
          unitNumber: item.unitNumber,
          unitTitle: item.unitTitle,
        };
      });

      const score =
        activeExam.questions.length > 0
          ? Math.round((correctCount / activeExam.questions.length) * 100)
          : 0;

      const updatedResults = saveLgsExamResult({
        examId: activeExam.id,
        completed: true,
        score,
        correct: correctCount,
        wrong: wrongCount,
        blank: blankCount,
        completedAt: Date.now(),
      });
      setExamResults(updatedResults);

      setTimedOut(isTimeout);
      setFinished(true);
      setConfirmFinish(false);
      onCompleteExam(lgsItems, currentAnswers, correctCount, wrongCount);
      if (correctCount >= 6) {
        onCelebrate();
      }
      playTone(correctCount >= 6 ? 'complete' : 'wrong');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeExam, onCompleteExam, onCelebrate]
  );

  // Live 15:00 countdown timer while exam is active
  useEffect(() => {
    if (!activeExam || finished) return;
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
  }, [activeExam, finished]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (activeExam && !finished && timeLeft === 0) {
      finishExam(true);
    }
  }, [activeExam, timeLeft, finished, finishExam]);

  const results = useMemo(() => {
    if (!activeExam) {
      return {
        correct: 0,
        wrong: 0,
        blank: 0,
        score: 0,
        elapsedSeconds: 0,
        unitStats: [] as Array<{
          unitNumber: number;
          unitTitle: string;
          total: number;
          correct: number;
          wrong: number;
          blank: number;
        }>,
      };
    }

    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const unitMap = new Map<
      number,
      { unitNumber: number; unitTitle: string; total: number; correct: number; wrong: number; blank: number }
    >();

    activeExam.questions.forEach((item, idx) => {
      const existing = unitMap.get(item.unitNumber) || {
        unitNumber: item.unitNumber,
        unitTitle: item.unitTitle,
        total: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
      };
      existing.total += 1;

      const picked = answers[idx];
      if (typeof picked !== 'number') {
        blank += 1;
        existing.blank += 1;
      } else if (picked === item.question.correctIndex) {
        correct += 1;
        existing.correct += 1;
      } else {
        wrong += 1;
        existing.wrong += 1;
      }

      unitMap.set(item.unitNumber, existing);
    });

    const score =
      activeExam.questions.length > 0
        ? Math.round((correct / activeExam.questions.length) * 100)
        : 0;
    const elapsedSeconds = Math.max(0, EXAM_DURATION_SECONDS - timeLeft);

    return {
      correct,
      wrong,
      blank,
      score,
      elapsedSeconds,
      unitStats: Array.from(unitMap.values()).sort((a, b) => a.unitNumber - b.unitNumber),
    };
  }, [activeExam, answers, timeLeft]);

  // =========================================================================
  // 1. EXAM CENTER HUB (MAIN LIST)
  // =========================================================================
  if (!activeExam) {
    const completedCount = LGS_MOCK_EXAMS.filter((e) => examResults[e.id]?.completed).length;

    return (
      <div className="animate-fade-up mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
              <GraduationCap className="h-4 w-4" />
              <span>Okul Derslerini Destekleyici Etkinlik ve Testler</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              LGS Deneme Sınavları <span className="text-base font-semibold text-slate-500 sm:text-lg">/ Practice Exams</span>
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
              8. sınıf LGS soru tarzını destekleyen grafik, tablo, mesajlaşma ekranı, diyalog, paragraf ve senaryo analizlerinden oluşan 10 soruluk özgün deneme sınavları.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMistakes}
            className="btn-tactile inline-flex self-start sm:self-auto items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-2xs hover:bg-slate-50 cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4 text-rose-600" />
            <span>Hata Defterim</span>
          </button>
        </div>

        {/* Summary Metrics Bar */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Hazır Deneme</div>
              <div className="font-display text-xl font-bold text-slate-900 tabular-nums">
                {LGS_MOCK_EXAMS.length} Deneme
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Tamamlanan</div>
              <div className="font-display text-xl font-bold text-emerald-700 tabular-nums">
                {completedCount} / {LGS_MOCK_EXAMS.length}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Süre ve Değerlendirme</div>
              <div className="font-display text-sm font-bold text-slate-900">
                15 Dk · Doğru / Yanlış / Başarı (%)
              </div>
            </div>
          </div>
        </div>

        {/* Exam Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {LGS_MOCK_EXAMS.map((exam, index) => {
            const record = examResults[exam.id];
            const isCompleted = Boolean(record?.completed);

            return (
              <article
                key={exam.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-teal-300 hover:shadow-md sm:p-6"
              >
                <div>
                  {/* Top Badges: Exam Number + Completion & Score Badge */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                      <span>Deneme #{index + 1}</span>
                      <span className="text-emerald-400">· {exam.scopeLabel}</span>
                    </span>

                    {isCompleted && record ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Tamamlandı</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 tabular-nums">
                          <Award className="h-3.5 w-3.5 text-amber-600" />
                          <span>
                            %{exam.questions.length > 0
                              ? Math.round((record.correct / exam.questions.length) * 100)
                              : record.score}{' '}
                            Başarı ({record.correct} D / {record.wrong} Y)
                          </span>
                        </span>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
                        <span>Henüz Çözülmedi</span>
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {exam.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {exam.subtitle}
                  </p>

                  {/* Exam Format Highlights */}
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1">
                      10 Yeni Nesil Soru
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1">
                      15 Dakika Sayaç
                    </span>
                    <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-[#0F766E]">
                      Ünite Bazlı Analiz
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => startExam(exam.id)}
                    className="btn-tactile flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F766E] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#115E59] transition-colors cursor-pointer"
                  >
                    {isCompleted ? (
                      <>
                        <RotateCcw className="h-4 w-4" />
                        <span>Sınavı Tekrar Çöz</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        <span>Sınavı Başlat</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  const totalCount = activeExam.questions.length;
  const answeredCount = Object.keys(answers).length;
  const currentItem = activeExam.questions[currentIndex];

  // =========================================================================
  // 2. RESULT SCREEN
  // =========================================================================
  if (finished) {
    const weakUnits = results.unitStats.filter((u) => u.wrong > 0 || u.blank > 0);

    return (
      <div className="mx-auto max-w-4xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {timedOut && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-semibold text-amber-950"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
            <span>
              15 dakikalık sınav süresi doldu. İşaretlediğin cevaplar üzerinden LGS sonucun otomatik olarak hesaplandı.
            </span>
          </div>
        )}

        {/* Main Summary Card */}
        <section className="animate-pop rounded-3xl border-2 border-emerald-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Trophy className="h-8 w-8 text-amber-500" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              {activeExam.title}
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
              <strong className="text-slate-900">Hata Defterim</strong> bölümüne kaydedildi.
            </p>
          </div>

          {/* Summary Table */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-center text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Doğru</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Yanlış</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Boş</th>
                    <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">Başarı</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white font-display text-2xl font-bold tabular-nums">
                    <td className="px-4 py-4 text-emerald-700">{results.correct}</td>
                    <td className="px-4 py-4 text-rose-600">{results.wrong}</td>
                    <td className="px-4 py-4 text-slate-500">{results.blank}</td>
                    <td className="bg-emerald-50/70 px-4 py-4 text-emerald-800">
                      %{results.score}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={exitToHub}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-xs hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Deneme Merkezine Dön</span>
            </button>

            <button
              type="button"
              onClick={() => startExam(activeExam.id)}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#115E59] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Bu Denemeyi Tekrar Çöz</span>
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

        {/* Unit-Based Topic Analysis */}
        <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                Ünite Bazlı Konu Analizi <span className="text-sm font-semibold text-slate-500">/ Unit Analysis</span>
              </h2>
              <p className="text-xs text-slate-500">
                {weakUnits.length === 0
                  ? 'Tebrikler! Bu denemedeki tüm ünitelerde %100 başarı gösterdin.'
                  : `Tekrar edilmesi önerilen üniteler: ${weakUnits
                      .map((u) => `${u.unitNumber}. ${u.unitTitle}`)
                      .join(', ')}`}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {results.unitStats.map((u) => {
              const isMastered = u.wrong === 0 && u.blank === 0;
              return (
                <div
                  key={u.unitNumber}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                    isMastered
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-rose-200 bg-rose-50/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900">
                      Unit {u.unitNumber}: {u.unitTitle}{getUnitMeta(`g8-u${u.unitNumber}`) ? ` / ${getUnitMeta(`g8-u${u.unitNumber}`)!.titleTr}` : ''}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600 tabular-nums">
                      {u.correct} Doğru · {u.wrong} Yanlış · {u.blank} Boş
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      isMastered
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isMastered ? 'Tam Başarı' : 'Eksik Kazanım'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Turkish Solutions ("Neden Doğru / Neden Yanlış?") */}
        <section className="mt-8">
          <h2 className="mb-4 font-display text-xl font-bold text-slate-900">
            Soru Çözüm İncelemesi ({totalCount} Soru)
          </h2>
          <div className="space-y-4">
            {activeExam.questions.map((item, idx) => {
              const picked = answers[idx];
              const isBlank = typeof picked !== 'number';
              const isCorrect = !isBlank && picked === item.question.correctIndex;

              return (
                <article
                  key={item.question.id}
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
                      <span className="text-xs font-bold text-slate-700">
                        Unit {item.unitNumber}: {item.unitTitle}{getUnitMeta(`g8-u${item.unitNumber}`) ? ` / ${getUnitMeta(`g8-u${item.unitNumber}`)!.titleTr}` : ''}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                        {item.questionTypeLabel}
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

                  <div className="mt-3.5 rounded-xl border border-teal-200/80 bg-teal-50/40 p-4 text-sm leading-relaxed text-slate-800">
                    <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                      Neden Doğru / Neden Yanlış?
                    </div>
                    <div className="whitespace-pre-line text-slate-700">
                      {item.question.explanationTr}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <ShareResultCard
          title={`İngilizce Akademi · ${activeExam.title} Sonucum`}
          summaryLine={`Başarı: %${results.score} (${results.correct} doğru, ${results.wrong} yanlış, ${results.blank} boş)`}
          shareText={`İngilizce Akademi ${activeExam.title} sonucum: %${results.score} başarı! (${results.correct} doğru, ${results.wrong} yanlış, ${results.blank} boş · Süre: ${formatTimer(results.elapsedSeconds)})`}
        />

        <TutoringSupportCard onOpenContact={onOpenContact} />
      </div>
    );
  }

  // =========================================================================
  // 3. ACTIVE EXAM SCREEN
  // =========================================================================
  if (!currentItem) return null;

  const pickedOption = answers[currentIndex];
  const isCriticalTime = timeLeft <= 60;
  const isWarningTime = timeLeft <= 180 && !isCriticalTime;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-5 sm:px-6 sm:pt-7">
      {/* Top sticky exam control bar */}
      <div className="sticky top-16 z-20 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={exitToHub}
            title="Deneme Merkezine Dön"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              {activeExam.scopeLabel} · 10 Soru
            </div>
            <h1 className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
              {activeExam.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Optional Toggleable 15:00 Countdown Timer */}
          {showTimer ? (
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
              <div
                aria-label="Kalan sınav süresi"
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-display text-sm font-bold tabular-nums ${
                  isCriticalTime
                    ? 'bg-rose-100 text-rose-700 animate-pulse'
                    : isWarningTime
                    ? 'bg-amber-100 text-amber-800'
                    : 'text-slate-900'
                }`}
              >
                <Clock className="h-4 w-4 shrink-0" />
                <span>{formatTimer(timeLeft)}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowTimer(false)}
                title="Sayacı gizle"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-500 hover:bg-white hover:text-slate-800 cursor-pointer"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Gizle</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowTimer(true)}
              title="15 dakikalık sayacı göster"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Sayacı Göster</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (answeredCount < totalCount) {
                setConfirmFinish(true);
              } else {
                finishExam(false);
              }
            }}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 sm:px-4 sm:text-sm cursor-pointer"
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
            Henüz <strong>{totalCount - answeredCount} soru</strong> boş görünüyor. Sınavı şimdi bitirmek istiyor musun?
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

      {/* Question number quick-jump strip (1-10) */}
      <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Soru numaraları">
        {activeExam.questions.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = typeof answers[idx] === 'number';
          return (
            <button
              key={`${item.question.id}-nav`}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs font-bold tabular-nums transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-xs'
                  : isAnswered
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
        <span className="ml-auto text-xs font-semibold text-slate-500 tabular-nums">
          {answeredCount} / {totalCount} İşaretlendi
        </span>
      </div>

      {/* Question Card */}
      <article
        key={currentItem.question.id}
        className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-bold text-slate-900">
              Soru {currentIndex + 1} / {totalCount}
            </span>
            <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
              Unit {currentItem.unitNumber}: {currentItem.unitTitle}{getUnitMeta(`g8-u${currentItem.unitNumber}`) ? ` / ${getUnitMeta(`g8-u${currentItem.unitNumber}`)!.titleTr}` : ''}
            </span>
          </div>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {currentItem.questionTypeLabel}
          </span>
        </div>

        {/* Question Stimulus (100% English) */}
        <LgsVisualStimulus item={currentItem} />

        {/* Question Stem (100% English) */}
        <h2 className="whitespace-pre-line font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {currentItem.question.question}
        </h2>

        {/* Options A/B/C/D (100% English) */}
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
                    ? 'border-[#0F766E] bg-teal-50/70 text-teal-950 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold ${
                    isSelected ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700'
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
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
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
              <span>Sınavı Bitir ve Sonucu Gör</span>
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
