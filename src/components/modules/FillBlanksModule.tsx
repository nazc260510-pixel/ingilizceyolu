import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import type { FillBlankItem } from '@/src/types/curriculum';
import { playTone } from '@/src/utils/soundFx';

interface FillBlanksModuleProps {
  items: FillBlankItem[];
  completed: boolean;
  onComplete: () => void;
}

export function FillBlanksModule({ items, completed, onComplete }: FillBlanksModuleProps) {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const current = items[step];
  const isCorrect = checked && chosen === current?.answer;

  const handleCheck = (value?: string) => {
    const pick = value ?? chosen;
    if (!pick || checked) return;
    setChosen(pick);
    setChecked(true);
    if (pick === current.answer) {
      setScore((s) => s + 1);
      playTone('correct');
    } else {
      playTone('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= items.length) {
      setFinished(true);
      onComplete();
    } else {
      setStep((s) => s + 1);
      setChosen(null);
      setChecked(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setChosen(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="animate-pop rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xs">
          <Trophy className="h-7 w-7 text-amber-500" />
        </div>
        <h3 className="font-display text-2xl font-bold text-emerald-950">
          Boşluk Doldurma Tamamlandı!
        </h3>
        <p className="mt-2 text-sm text-emerald-800 tabular-nums">
          {items.length} sorudan {score} doğru yanıt. {completed ? 'Tekrar puanı eklendi.' : '+30 XP kazandın!'}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="btn-tactile mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Tekrar Çöz
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-sky-500 transition-all duration-300"
            style={{ width: `${((step + (checked ? 1 : 0)) / items.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-slate-600 tabular-nums">
          {step + 1} / {items.length}
        </span>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="text-xs font-semibold text-slate-500">
          Doğru kelimeyi boşluğa sürükle veya tıkla
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
          {current.before && <span>{current.before}</span>}
          <span
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragOver(false);
              const word = e.dataTransfer.getData('text/plain');
              if (word) handleCheck(word);
            }}
            className={`inline-flex min-w-[110px] items-center justify-center rounded-xl border-2 border-dashed px-4 py-1.5 text-center transition-colors ${
              checked
                ? isCorrect
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 border-solid'
                  : 'border-rose-500 bg-rose-50 text-rose-800 border-solid'
                : isDragOver
                ? 'border-sky-500 bg-sky-50 text-sky-900'
                : chosen
                ? 'border-sky-400 bg-sky-50 text-sky-900 border-solid'
                : 'border-slate-300 bg-slate-50 text-slate-400'
            }`}
          >
            {chosen || '_______'}
          </span>
          {current.after && <span>{current.after}</span>}
        </div>

        <p className="mt-3 text-sm text-slate-500">Türkçesi: {current.translationTr}</p>

        {/* Draggable / Clickable Options */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {current.options.map((opt) => {
            const isPicked = chosen === opt;
            return (
              <button
                key={opt}
                type="button"
                draggable={!checked}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', opt)}
                disabled={checked}
                onClick={() => handleCheck(opt)}
                className={`btn-tactile rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                  checked && opt === current.answer
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : checked && isPicked && !isCorrect
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : isPicked
                    ? 'border-sky-500 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/50'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {checked && (
          <div
            className={`animate-fade-up mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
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
                  {isCorrect ? 'Harika! Doğru yanıt.' : `Doğru cevap: ${current.answer}`}
                </div>
                <div className="mt-0.5 opacity-90">{current.explanationTr}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {step + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
