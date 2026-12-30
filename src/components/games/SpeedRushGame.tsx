import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clock, Flame, X, Zap } from 'lucide-react';
import { getUnitContent, getUnitsByGrade } from '@/src/data/curriculumData';
import type { UnitContent, UnitMeta, VocabItem } from '@/src/types/curriculum';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';
import { recordGameHighScore } from './gameHighScores';

interface SpeedRushGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

interface RushCard {
  en: string;
  trShown: string;
  trReal: string;
  isMatch: boolean;
}

const GAME_SECONDS = 60;

function collectVocabPool(unit: UnitMeta, content: UnitContent): VocabItem[] {
  const seen = new Set<string>();
  const pool: VocabItem[] = [];

  const push = (items: VocabItem[]) => {
    for (const v of items) {
      if (!v.en || !v.tr) continue;
      const key = v.en.toLowerCase().trim();
      if (seen.has(key)) continue;
      seen.add(key);
      pool.push(v);
    }
  };

  push(content.vocabulary || []);

  if (pool.length < 18) {
    for (const sib of getUnitsByGrade(unit.grade)) {
      if (sib.id === unit.id) continue;
      const sibContent = getUnitContent(sib.id);
      if (sibContent) push(sibContent.vocabulary || []);
      if (pool.length >= 28) break;
    }
  }

  return pool;
}

function makeRushCard(pool: VocabItem[], prevEn?: string): RushCard {
  const candidates = pool.length > 1 ? pool.filter((p) => p.en !== prevEn) : pool;
  const item = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  const isMatch = Math.random() < 0.5 || pool.length < 2;

  if (isMatch) {
    return { en: item.en, trShown: item.tr, trReal: item.tr, isMatch: true };
  }

  const distractors = pool.filter(
    (p) => p.en.toLowerCase() !== item.en.toLowerCase() && p.tr.toLowerCase() !== item.tr.toLowerCase()
  );
  const wrongItem = distractors[Math.floor(Math.random() * distractors.length)] || item;
  return {
    en: item.en,
    trShown: wrongItem.tr,
    trReal: item.tr,
    isMatch: wrongItem.tr.toLowerCase() === item.tr.toLowerCase(),
  };
}

export function SpeedRushGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: SpeedRushGameProps) {
  const vocabPool = useMemo(() => collectVocabPool(unit, content), [unit, content]);

  const [card, setCard] = useState<RushCard>(() => makeRushCard(vocabPool));
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [flash, setFlash] = useState<'none' | 'good' | 'bad'>('none');
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [recordInfo, setRecordInfo] = useState<{ bestScore: number; isNewRecord: boolean }>({
    bestScore: 0,
    isNewRecord: false,
  });

  const finishedRef = useRef(false);
  const scoreRef = useRef(score);
  const correctRef = useRef(correctCount);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    correctRef.current = correctCount;
  }, [correctCount]);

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

  useEffect(() => {
    if (timeLeft === 0 && !finishedRef.current) {
      finishedRef.current = true;
      setFinished(true);
      const finalScore = scoreRef.current;
      const rec = recordGameHighScore('speedRush', finalScore);
      setRecordInfo(rec);
      onAwardXp(Math.max(15, Math.min(80, Math.round(finalScore / 8))));
      if (correctRef.current >= 8) onCelebrate();
      playTone('complete');
    }
  }, [timeLeft, onAwardXp, onCelebrate]);

  const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  const handleAnswer = useCallback(
    (userSaysMatch: boolean) => {
      if (finished || !card) return;
      const isRight = userSaysMatch === card.isMatch;

      if (isRight) {
        const nextStreak = streak + 1;
        const nextMult = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
        setScore((s) => s + 10 * nextMult);
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setMaxStreak((m) => Math.max(m, nextStreak));
        setFlash('good');
        setLastFeedback(`+${10 * nextMult} puan${nextMult > 1 ? ` (${nextMult}x Kombo!)` : ''}`);
        playTone('correct');
      } else {
        setWrongCount((w) => w + 1);
        setStreak(0);
        setFlash('bad');
        setLastFeedback(`Doğrusu: ${card.en} = ${card.trReal}`);
        playTone('wrong');
      }

      setCard(makeRushCard(vocabPool, card.en));
      window.setTimeout(() => setFlash('none'), 240);
    },
    [finished, card, streak, vocabPool]
  );

  // Keyboard shortcuts (ArrowLeft / D = Doğru, ArrowRight / Y = Yanlış)
  useEffect(() => {
    if (finished) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'd') {
        handleAnswer(true);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'y') {
        handleAnswer(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, handleAnswer]);

  const handleRestart = () => {
    finishedRef.current = false;
    setTimeLeft(GAME_SECONDS);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setStreak(0);
    setMaxStreak(0);
    setFlash('none');
    setLastFeedback(null);
    setFinished(false);
    setCard(makeRushCard(vocabPool));
  };

  if (finished) {
    const totalAnswered = correctCount + wrongCount;
    const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
    const stars: 1 | 2 | 3 = score >= 200 ? 3 : score >= 100 ? 2 : 1;

    return (
      <GameSummaryModal
        gameTitle="Speed Rush 60s · Zamana Karşı Kelime Yarışı"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={Math.max(15, Math.min(80, Math.round(score / 8)))}
        bestScore={recordInfo.bestScore}
        isNewRecord={recordInfo.isNewRecord}
        stats={[
          { label: 'Doğru', value: String(correctCount) },
          { label: 'Yanlış', value: String(wrongCount) },
          { label: 'En İyi Kombo', value: `${maxStreak} seri` },
          { label: 'İsabet', value: `%${accuracy}` },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  const urgent = timeLeft <= 8;
  const warning = timeLeft <= 15 && !urgent;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Top HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-display text-base font-bold tabular-nums ${
            urgent
              ? 'animate-pulse border-rose-300 bg-rose-50 text-rose-700'
              : warning
              ? 'border-amber-300 bg-amber-50 text-amber-800'
              : 'border-slate-200 bg-slate-50 text-slate-900'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>{timeLeft} sn</span>
        </div>

        <div className="flex items-center gap-2">
          {multiplier > 1 && (
            <span className="animate-pop inline-flex items-center gap-1 rounded-xl bg-amber-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-xs tabular-nums">
              <Flame className="h-3.5 w-3.5 fill-current" />
              <span>{multiplier}x KOMBO</span>
            </span>
          )}
          <div className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-1.5 font-display text-base font-bold text-rose-700 tabular-nums">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>{score}</span>
          </div>
        </div>
      </div>

      {/* Timer bar */}
      <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            urgent ? 'bg-rose-600' : warning ? 'bg-amber-500' : 'bg-emerald-600'
          }`}
          style={{ width: `${Math.max(2, (timeLeft / GAME_SECONDS) * 100)}%` }}
        />
      </div>

      {/* Card */}
      <section
        className={`rounded-3xl border-2 p-6 text-center shadow-sm transition-all duration-150 sm:p-10 ${
          flash === 'good'
            ? 'border-emerald-400 bg-emerald-50/70'
            : flash === 'bad'
            ? 'border-rose-400 bg-rose-50/70'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Bu eşleşme doğru mu?
        </div>

        <div className="mt-6 rounded-2xl bg-slate-900 px-5 py-6 text-white shadow-inner sm:py-8">
          <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
            English Word
          </div>
          <div className="mt-1 break-words font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {card.en}
          </div>
        </div>

        <div className="my-3 text-lg font-bold text-slate-300">=</div>

        <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-5 py-5 sm:py-6">
          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            Türkçe Anlamı
          </div>
          <div className="mt-1 break-words font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {card.trShown}
          </div>
        </div>

        <div className="mt-4 min-h-[24px] text-xs font-bold text-slate-600 sm:text-sm">
          {lastFeedback || '3 doğru üst üste = 2x, 6 doğru = 3x puan!'}
        </div>

        {/* Thumb-friendly buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => handleAnswer(true)}
            className="btn-tactile flex min-h-[60px] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-4 font-display text-lg font-bold text-white shadow-sm hover:bg-emerald-700 cursor-pointer"
          >
            <Check className="h-6 w-6 stroke-[3]" />
            <span>DOĞRU</span>
          </button>

          <button
            type="button"
            onClick={() => handleAnswer(false)}
            className="btn-tactile flex min-h-[60px] items-center justify-center gap-2 rounded-2xl bg-rose-600 px-4 py-4 font-display text-lg font-bold text-white shadow-sm hover:bg-rose-700 cursor-pointer"
          >
            <X className="h-6 w-6 stroke-[3]" />
            <span>YANLIŞ</span>
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs font-semibold text-slate-500 tabular-nums">
          <span>Doğru: {correctCount}</span>
          <span>·</span>
          <span>Yanlış: {wrongCount}</span>
          <span>·</span>
          <span>Seri: {streak}</span>
        </div>
      </section>
    </div>
  );
}
