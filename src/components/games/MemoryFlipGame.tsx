import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, HelpCircle, RotateCcw, Sparkles, Timer, Volume2 } from 'lucide-react';
import type { UnitContent, UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';

interface MemoryFlipGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

interface CardItem {
  uid: string;
  pairId: string;
  lang: 'en' | 'tr';
  text: string;
  speakText?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(content: UnitContent, pairCount: number): CardItem[] {
  const rawPairs: { id: string; en: string; tr: string }[] = [];

  (content.vocabulary || []).forEach((v) => {
    if (v.en && v.tr && !rawPairs.some((p) => p.en.toLowerCase() === v.en.toLowerCase())) {
      rawPairs.push({ id: v.id, en: v.en, tr: v.tr });
    }
  });

  if (rawPairs.length < pairCount) {
    (content.matching || []).forEach((m) => {
      if (m.left && m.right && !rawPairs.some((p) => p.en.toLowerCase() === m.left.toLowerCase())) {
        rawPairs.push({ id: m.id, en: m.left, tr: m.right });
      }
    });
  }

  const chosen = shuffle(rawPairs).slice(0, Math.min(pairCount, rawPairs.length));
  const cards: CardItem[] = [];
  chosen.forEach((pair) => {
    cards.push({
      uid: `${pair.id}-en`,
      pairId: pair.id,
      lang: 'en',
      text: pair.en,
      speakText: pair.en,
    });
    cards.push({
      uid: `${pair.id}-tr`,
      pairId: pair.id,
      lang: 'tr',
      text: pair.tr,
    });
  });

  return shuffle(cards);
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MemoryFlipGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: MemoryFlipGameProps) {
  const [pairCount, setPairCount] = useState<6 | 8>(6);
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => buildDeck(content, pairCount), [content, pairCount, seed]);
  const totalPairs = Math.floor(deck.length / 2);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  const lockRef = useRef(false);
  const awardedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!started || done) return;
    timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [started, done]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleRestart = (nextCount?: 6 | 8) => {
    stopSpeaking();
    if (timerRef.current) window.clearInterval(timerRef.current);
    lockRef.current = false;
    awardedRef.current = false;
    if (nextCount) setPairCount(nextCount);
    setSeed((s) => s + 1);
    setFlipped([]);
    setMatched([]);
    setWrongPair([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setDone(false);
    setEarnedXp(0);
  };

  const handleFlip = (card: CardItem) => {
    if (done) return;
    if (matched.includes(card.pairId) || flipped.includes(card.uid)) {
      if (card.speakText) {
        speakEnglish(card.speakText, LISTENING_NORMAL_RATE, undefined, undefined, {
          grade: unit.grade,
        });
      }
      return;
    }
    if (lockRef.current) return;

    if (!started) setStarted(true);
    if (card.speakText) {
      speakEnglish(card.speakText, LISTENING_NORMAL_RATE, undefined, undefined, {
        grade: unit.grade,
      });
    }

    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      lockRef.current = true;
      setMoves((m) => m + 1);

      const [firstUid, secondUid] = nextFlipped;
      const firstCard = deck.find((c) => c.uid === firstUid);
      const secondCard = deck.find((c) => c.uid === secondUid);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matched, firstCard.pairId];
        window.setTimeout(() => {
          setMatched(nextMatched);
          setFlipped([]);
          lockRef.current = false;
          playTone('correct');

          if (nextMatched.length >= totalPairs) {
            const finalMoves = moves + 1;
            const bonus = Math.max(0, (totalPairs * 3 - finalMoves) * 4);
            const xp = Math.max(25, 25 + Math.round(bonus * 0.6));
            setEarnedXp(xp);
            if (!awardedRef.current) {
              awardedRef.current = true;
              onAwardXp(xp);
            }
            playTone('complete');
            onCelebrate();
            window.setTimeout(() => setDone(true), 450);
          }
        }, 380);
      } else {
        setWrongPair(nextFlipped);
        playTone('wrong');
        window.setTimeout(() => {
          setWrongPair([]);
          setFlipped([]);
          lockRef.current = false;
        }, 850);
      }
    }
  };

  if (done) {
    const score = Math.max(100, totalPairs * 120 - Math.max(0, moves - totalPairs) * 20);
    const stars: 1 | 2 | 3 =
      moves <= totalPairs * 1.6 ? 3 : moves <= totalPairs * 2.3 ? 2 : 1;

    return (
      <GameSummaryModal
        gameTitle="Çevirmeli Hafıza Kartları"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={earnedXp}
        stats={[
          { label: 'Hamle', value: String(moves) },
          { label: 'Süre', value: formatTime(seconds) },
          { label: 'Eşleşme', value: `${totalPairs}/${totalPairs}` },
        ]}
        onPlayAgain={() => handleRestart()}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* HUD + difficulty selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm tabular-nums">
        <div className="flex flex-wrap items-center gap-3 text-slate-600">
          <span>
            Eşleşme <strong className="text-emerald-700">{matched.length}/{totalPairs}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            Hamle <strong className="text-slate-900">{moves}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1">
            <Timer className="h-3.5 w-3.5 text-slate-400" />
            <strong className="text-slate-900">{formatTime(seconds)}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => handleRestart(6)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                pairCount === 6 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              6 Çift
            </button>
            <button
              type="button"
              onClick={() => handleRestart(8)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                pairCount === 8 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              8 Çift
            </button>
          </div>
          <button
            type="button"
            onClick={() => handleRestart()}
            aria-label="Kartları karıştır ve yeniden başlat"
            className="btn-tactile flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3D Flip Card Grid */}
      <div
        className={`grid gap-2.5 sm:gap-4 ${
          pairCount === 8 ? 'grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'
        }`}
      >
        {deck.map((card) => {
          const isMatched = matched.includes(card.pairId);
          const isFlipped = flipped.includes(card.uid) || isMatched;
          const isWrong = wrongPair.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isFlipped ? `${card.lang === 'en' ? 'İngilizce' : 'Türkçe'}: ${card.text}` : 'Kapalı kartı çevir'}
              className={`perspective-1000 group relative aspect-[4/3] min-h-[104px] w-full cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:min-h-[128px] ${
                isWrong ? 'animate-shake' : ''
              } ${isMatched ? 'animate-match-glow' : ''}`}
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-300 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Card Back */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-emerald-700/20 bg-gradient-to-br from-emerald-500 to-teal-700 p-3 text-white shadow-xs transition-transform group-hover:scale-[1.02]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/18">
                    <HelpCircle className="h-5 w-5 text-white" />
                  </div>
                </div>

                {/* Card Front */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-2.5 text-center shadow-sm sm:p-3.5 ${
                    isMatched
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-950'
                      : card.lang === 'en'
                      ? 'border-emerald-200 bg-white text-slate-900'
                      : 'border-sky-200 bg-sky-50/60 text-slate-900'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1 text-[10px] font-bold tracking-wide text-slate-500">
                    {isMatched ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Eşleşti</span>
                      </>
                    ) : card.lang === 'en' ? (
                      <>
                        <Volume2 className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-700">EN</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-3 w-3 text-sky-600" />
                        <span className="text-sky-700">TR</span>
                      </>
                    )}
                  </div>
                  <span className="line-clamp-3 font-display text-sm font-bold leading-snug sm:text-base">
                    {card.text}
                  </span>
                  {isMatched && (
                    <Sparkles className="absolute right-2 top-2 h-3.5 w-3.5 text-amber-500" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
