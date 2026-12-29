import { useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { StructuredTableCard } from '@/src/components/UnitTestView';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { GradeLevel, QuizQuestion } from '@/src/types/curriculum';
import { playTone } from '@/src/utils/soundFx';
import { parseStructuredPassage } from '@/src/utils/stimulusTableParser';

interface QuizModuleProps {
  grade: GradeLevel;
  questions: QuizQuestion[];
  bestScore?: number;
  completed: boolean;
  onFinish: (scorePercent: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizModule({ grade, questions, bestScore, completed, onFinish }: QuizModuleProps) {
  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[step];
  const answered = picked !== null;
  const isCorrect = picked === current?.correctIndex;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    if (idx === current.correctIndex) {
      setCorrectCount((c) => c + 1);
      playTone('correct');
    } else {
      playTone('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      const pct = Math.round((correctCount / questions.length) * 100);
      setFinished(true);
      onFinish(pct);
    } else {
      setStep((s) => s + 1);
      setPicked(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setPicked(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const passed = pct >= 70;
    return (
      <div
        className={`animate-pop rounded-3xl border p-8 text-center ${
          passed ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
        }`}
      >
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs">
          <Trophy className={`h-8 w-8 ${passed ? 'text-amber-500' : 'text-slate-400'}`} />
        </div>
        <h3 className="font-display text-2xl font-bold text-slate-900">
          {passed ? 'Tebrikler! Testi Başarıyla Geçtin' : 'İyi Deneme! Bir Kez Daha Dene'}
        </h3>
        <div className="mt-2 font-display text-4xl font-bold tabular-nums text-slate-900">
          %{pct}
        </div>
        <p className="mt-1 text-sm text-slate-700 tabular-nums">
          {questions.length} sorudan {correctCount} doğru yanıt · {completed ? 'Tekrar puanı eklendi.' : '+50 XP kazandın!'}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Testi Tekrar Çöz
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-600 tabular-nums">
          {grade === 8 ? 'LGS Tarzı Ünite Testi' : 'Yazılı Formatında Ünite Testi'} · Soru {step + 1} / {questions.length}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {typeof bestScore === 'number' && (
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">
              En yüksek puan: %{bestScore}
            </span>
          )}
          {isTeacher && (
            <button
              type="button"
              onClick={() => setShowTeacherKey((v) => !v)}
              className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                showTeacherKey
                  ? 'border-amber-300 bg-amber-100 text-amber-950'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{showTeacherKey ? 'Cevabı Gizle' : 'Cevapları Göster'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-orange-500 transition-all duration-300"
          style={{ width: `${((step + (answered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        {isTeacher && showTeacherKey && current && (
          <div className="animate-fade-up mb-4 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-950">
            <div className="font-bold">
              Öğretmen Cevap Anahtarı: {OPTION_LETTERS[current.correctIndex]}){' '}
              {current.options[current.correctIndex]}
            </div>
            <p className="mt-1 text-amber-900">{current.explanationTr}</p>
          </div>
        )}

        {current.stimulus && (() => {
          const parsedTable = parseStructuredPassage(current.stimulus);
          if (parsedTable) {
            return <StructuredTableCard table={parsedTable} />;
          }
          return (
            <div className="mb-4 whitespace-pre-line rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
              {current.stimulus}
            </div>
          );
        })()}

        <h3 className="whitespace-pre-line font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {current.question}
        </h3>

        <div className="mt-5 space-y-2.5">
          {current.options.map((opt, idx) => {
            const chosen = picked === idx;
            const right = idx === current.correctIndex;
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                  answered && right
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                    : answered && chosen && !right
                    ? 'border-rose-400 bg-rose-50 text-rose-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-orange-400 hover:bg-orange-50/40'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    answered && right
                      ? 'bg-emerald-600 text-white'
                      : answered && chosen && !right
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="pt-0.5">{opt}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`animate-fade-up mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
              <div className="text-sm">
                <div className="font-bold">
                  {isCorrect ? 'Doğru cevap!' : `Doğru şık: ${OPTION_LETTERS[current.correctIndex]}`}
                </div>
                <div className="mt-0.5 opacity-90">{current.explanationTr}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {step + 1 >= questions.length ? 'Testi Bitir' : 'Sonraki Soru'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
