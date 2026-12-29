import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, KeyRound, RotateCcw, Timer, Trophy, Volume2 } from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { GradeLevel, MatchingPair } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';

interface MatchingModuleProps {
  grade?: GradeLevel;
  pairs: MatchingPair[];
  bestSeconds?: number;
  completed: boolean;
  onComplete: (seconds: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchingModule({ grade, pairs, bestSeconds, completed, onComplete }: MatchingModuleProps) {
  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [round, setRound] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState(false);

  const leftItems = useMemo(() => shuffle(pairs), [pairs, round]);
  const rightItems = useMemo(() => shuffle(pairs), [pairs, round]);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [finished, round]);

  useEffect(() => {
    if (!selectedLeft || !selectedRight) return;
    setMoves((m) => m + 1);

    if (selectedLeft === selectedRight) {
      playTone('correct');
      const nextMatched = [...matchedIds, selectedLeft];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);

      if (nextMatched.length === pairs.length) {
        setFinished(true);
        onComplete(seconds);
      }
    } else {
      playTone('wrong');
      setWrongPair({ left: selectedLeft, right: selectedRight });
      const timeout = window.setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 450);
      return () => window.clearTimeout(timeout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLeft, selectedRight]);

  const handleRestart = () => {
    setRound((r) => r + 1);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMoves(0);
    setSeconds(0);
    setFinished(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-700 tabular-nums">
          <span>Eşleşme: {matchedIds.length} / {pairs.length}</span>
          <span>Hamle: {moves}</span>
          <span className="inline-flex items-center gap-1.5">
            <Timer className="h-4 w-4 text-slate-500" />
            {seconds} sn
          </span>
          {typeof bestSeconds === 'number' && (
            <span className="text-emerald-700">En iyi: {bestSeconds} sn</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isTeacher && !finished && (
            <button
              type="button"
              onClick={() => setShowTeacherKey((v) => !v)}
              className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                showTeacherKey
                  ? 'border-amber-300 bg-amber-100 text-amber-950'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              {showTeacherKey ? 'Cevapları Gizle' : 'Cevapları Göster'}
            </button>
          )}
          <button
            type="button"
            onClick={handleRestart}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Yeniden Karıştır
          </button>
        </div>
      </div>

      {isTeacher && showTeacherKey && !finished && (
        <div className="animate-fade-up rounded-2xl border border-amber-200 bg-amber-50/90 p-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-amber-950">
            <KeyRound className="h-3.5 w-3.5 text-amber-700" />
            <span>Öğretmen Cevap Anahtarı ({pairs.length} Eşleştirme)</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-white px-3 py-2 text-xs"
              >
                <span className="font-bold text-slate-900">{p.left}</span>
                <span className="text-slate-400">↔</span>
                <span className="font-semibold text-[#0F766E] text-right">{p.right}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {finished ? (
        <div className="animate-pop rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xs">
            <Trophy className="h-7 w-7 text-amber-500" />
          </div>
          <h3 className="font-display text-2xl font-bold text-emerald-950">
            Harika! Tüm çiftleri eşleştirdin
          </h3>
          <p className="mt-2 text-sm text-emerald-800 tabular-nums">
            {seconds} saniyede, {moves} hamleyle tamamladın. {completed ? 'Tekrar puanı eklendi.' : '+30 XP kazandın!'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="btn-tactile mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Tekrar Oyna
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Left column: English */}
          <div className="space-y-2.5">
            <div className="mb-1 text-xs font-semibold text-slate-500">İngilizce</div>
            {leftItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeft === item.id;
              const isWrong = wrongPair?.left === item.id;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-2 rounded-2xl border-2 px-4 py-3.5 transition-all ${
                    isMatched
                      ? 'animate-pop border-emerald-400 bg-emerald-50 text-emerald-900 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]'
                      : isWrong
                      ? 'animate-shake border-rose-400 bg-rose-50 text-rose-900'
                      : isSelected
                      ? 'border-sky-500 bg-sky-50 text-sky-950'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    disabled={isMatched}
                    onClick={() => {
                      speakEnglish(item.left, LISTENING_NORMAL_RATE, undefined, undefined, { grade });
                      setSelectedLeft(item.id);
                    }}
                    className="flex flex-1 items-center justify-between gap-2 text-left text-sm font-semibold disabled:cursor-default cursor-pointer"
                  >
                    <span>{item.left}</span>
                    {isMatched && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.left, LISTENING_NORMAL_RATE, undefined, undefined, { grade })}
                    aria-label={`${item.left} seslendir`}
                    className="rounded-lg p-1 text-slate-400 hover:bg-white/70 hover:text-emerald-700 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right column: Turkish */}
          <div className="space-y-2.5">
            <div className="mb-1 text-xs font-semibold text-slate-500">Türkçe Anlamı</div>
            {rightItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedRight === item.id;
              const isWrong = wrongPair?.right === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedRight(item.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all disabled:cursor-default cursor-pointer ${
                    isMatched
                      ? 'animate-pop border-emerald-400 bg-emerald-50 text-emerald-900 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]'
                      : isWrong
                      ? 'animate-shake border-rose-400 bg-rose-50 text-rose-900'
                      : isSelected
                      ? 'border-sky-500 bg-sky-50 text-sky-950'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <span>{item.right}</span>
                  {isMatched && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
