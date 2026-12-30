import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, Loader2, RotateCcw, Volume2, X, Zap } from 'lucide-react';
import type { UnitContent, UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';

interface SentenceBuilderGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

interface TrainSentence {
  id: string;
  promptTr: string;
  correctSentence: string;
  targetWords: string[];
  shuffledWords: { uid: string; word: string }[];
}

const WAGON_COLORS = [
  'bg-emerald-600 border-emerald-700 text-white',
  'bg-sky-600 border-sky-700 text-white',
  'bg-amber-500 border-amber-600 text-white',
  'bg-indigo-600 border-indigo-700 text-white',
  'bg-rose-500 border-rose-600 text-white',
  'bg-teal-600 border-teal-700 text-white',
];

const TOTAL_SENTENCES = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeWord(w: string): string {
  return w
    .toLowerCase()
    .replace(/[.,!?;:"'“”‘’()]/g, '')
    .trim();
}

function tokenizeSentence(sentence: string): string[] {
  return sentence
    .trim()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
}

function buildSentences(content: UnitContent): TrainSentence[] {
  const raw: { id: string; promptTr: string; sentence: string; words?: string[] }[] = [];

  (content.writing?.scramble || []).forEach((s) => {
    if (s.correctSentence && s.promptTr) {
      raw.push({
        id: `sc-${s.id}`,
        promptTr: s.promptTr,
        sentence: s.correctSentence,
        words: s.words?.length ? s.words : undefined,
      });
    }
  });

  if (content.listening?.orderTask?.audioText) {
    raw.push({
      id: `lo-${content.listening.orderTask.id}`,
      promptTr: content.listening.orderTask.translationTr,
      sentence: content.listening.orderTask.audioText,
      words: content.listening.orderTask.words?.length
        ? content.listening.orderTask.words
        : undefined,
    });
  }

  (content.speaking || []).forEach((sp) => {
    const tokens = tokenizeSentence(sp.sentence);
    if (tokens.length >= 3 && tokens.length <= 9) {
      raw.push({
        id: `sp-${sp.id}`,
        promptTr: sp.translationTr,
        sentence: sp.sentence,
        words: tokens,
      });
    }
  });

  // Deduplicate by normalized sentence
  const seen = new Set<string>();
  const unique = raw.filter((item) => {
    const key = normalizeWord(item.sentence);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return shuffle(unique)
    .slice(0, TOTAL_SENTENCES)
    .map((item) => {
      const targetWords = tokenizeSentence(item.sentence);
      const sourceWords =
        item.words && item.words.length === targetWords.length ? item.words : targetWords;
      let mixed = shuffle(sourceWords);
      // Ensure order is actually scrambled when possible
      if (
        mixed.length > 1 &&
        mixed.every((w, idx) => normalizeWord(w) === normalizeWord(targetWords[idx]))
      ) {
        mixed = [...mixed.slice(1), mixed[0]];
      }
      return {
        id: item.id,
        promptTr: item.promptTr,
        correctSentence: item.sentence,
        targetWords,
        shuffledWords: mixed.map((word, idx) => ({ uid: `${item.id}-w-${idx}`, word })),
      };
    });
}

function LocomotiveSvg({ chugging }: { chugging: boolean }) {
  return (
    <svg
      viewBox="0 0 92 72"
      className="h-14 w-auto shrink-0 sm:h-16"
      aria-hidden="true"
    >
      {/* Puffing smoke */}
      <circle
        cx="22"
        cy="14"
        r="6"
        fill="#CBD5E1"
        fillOpacity="0.8"
        className={chugging ? 'animate-puff' : ''}
      />
      <circle
        cx="12"
        cy="8"
        r="4.5"
        fill="#E2E8F0"
        fillOpacity="0.7"
        className={chugging ? 'animate-puff' : ''}
        style={{ animationDelay: '220ms' }}
      />
      {/* Chimney */}
      <rect x="20" y="18" width="12" height="18" rx="3" fill="#0F172A" />
      <rect x="17" y="16" width="18" height="5" rx="2" fill="#F59E0B" />
      {/* Boiler body */}
      <rect x="14" y="32" width="46" height="24" rx="7" fill="#059669" />
      <rect x="14" y="38" width="46" height="5" fill="#10B981" fillOpacity="0.6" />
      {/* Cabin */}
      <rect x="52" y="18" width="32" height="38" rx="6" fill="#047857" />
      <rect x="49" y="14" width="38" height="6" rx="3" fill="#F59E0B" />
      {/* Window */}
      <rect x="59" y="24" width="18" height="15" rx="3" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="2" />
      {/* Front cowcatcher */}
      <path d="M14 50 L4 58 L14 58 Z" fill="#F59E0B" />
      {/* Headlight */}
      <circle cx="14" cy="40" r="4" fill="#FEF08A" />
      {/* Wheels */}
      <circle cx="26" cy="58" r="8" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
      <circle cx="48" cy="58" r="8" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
      <circle cx="72" cy="58" r="9.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
    </svg>
  );
}

export function SentenceBuilderGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: SentenceBuilderGameProps) {
  const [seed, setSeed] = useState(0);
  const sentences = useMemo(() => buildSentences(content), [content, seed]);

  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<{ uid: string; word: string }[]>([]);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [showHint, setShowHint] = useState(false);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [score, setScore] = useState(0);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [done, setDone] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [dragUid, setDragUid] = useState<string | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const awardedRef = useRef(false);

  const current = sentences[index];
  const remainingPool = current
    ? current.shuffledWords.filter((item) => !placed.some((p) => p.uid === item.uid))
    : [];

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const playSentenceAudio = (sentence: string) => {
    speakEnglish(
      sentence,
      LISTENING_NORMAL_RATE,
      () => setIsAudioLoading(false),
      () => setIsAudioLoading(false),
      {
        grade: unit.grade,
        onLoadingChange: setIsAudioLoading,
        onError: () => setIsAudioLoading(false),
      }
    );
  };

  const handlePlaceWord = (item: { uid: string; word: string }) => {
    if (status === 'correct') return;
    setStatus('playing');
    setPlaced((prev) => (prev.some((p) => p.uid === item.uid) ? prev : [...prev, item]));
  };

  const handleRemoveWord = (uid: string) => {
    if (status === 'correct') return;
    setStatus('playing');
    setPlaced((prev) => prev.filter((p) => p.uid !== uid));
  };

  const handleCheck = () => {
    if (!current || placed.length !== current.targetWords.length) return;
    const isExact = placed.every(
      (p, i) => normalizeWord(p.word) === normalizeWord(current.targetWords[i])
    );

    if (isExact) {
      const pts = wrongAttempt ? 100 : 180;
      setScore((s) => s + pts);
      if (!wrongAttempt) setFirstTryCount((c) => c + 1);
      setStatus('correct');
      playTone('correct');
      playSentenceAudio(current.correctSentence);
      onCelebrate();
    } else {
      setWrongAttempt(true);
      setStatus('wrong');
      playTone('wrong');
    }
  };

  const handleNext = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    if (index + 1 >= sentences.length) {
      const xp = Math.max(25, Math.round(score / 15));
      setEarnedXp(xp);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(xp);
      }
      playTone('complete');
      onCelebrate();
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setPlaced([]);
      setStatus('playing');
      setShowHint(false);
      setWrongAttempt(false);
    }
  };

  const handleRestart = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setIndex(0);
    setPlaced([]);
    setStatus('playing');
    setShowHint(false);
    setWrongAttempt(false);
    setScore(0);
    setFirstTryCount(0);
    setDone(false);
    setEarnedXp(0);
  };

  const handleDropOnTrack = () => {
    if (!dragUid || !current) return;
    const fromPool = current.shuffledWords.find((w) => w.uid === dragUid);
    if (fromPool) handlePlaceWord(fromPool);
    setDragUid(null);
  };

  if (done) {
    const stars: 1 | 2 | 3 =
      firstTryCount >= Math.max(1, sentences.length - 1)
        ? 3
        : firstTryCount >= 2
        ? 2
        : 1;
    return (
      <GameSummaryModal
        gameTitle="Kelime Treni / Cümle Kurma"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={earnedXp}
        stats={[
          { label: 'İlk Denemede', value: `${firstTryCount}/${sentences.length}` },
          { label: 'Cümle', value: `${sentences.length}/${sentences.length}` },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (!current) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Bu ünite için cümle verisi bulunamadı.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Compact HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm tabular-nums">
        <div className="flex items-center gap-3 text-slate-600">
          <span>
            Tren <strong className="text-slate-900">{index + 1}/{sentences.length}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            Vagon <strong className="text-emerald-700">{placed.length}/{current.targetWords.length}</strong>
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-display text-lg font-bold text-slate-900">
          <Zap className="h-4 w-4 text-amber-500" />
          <span>{score} puan</span>
        </div>
      </div>

      {/* Prompt Banner */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-sky-700">
              Vagonları sıraya dizerek şu İngilizce cümleyi oluştur:
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              “{current.promptTr}”
            </h3>
            {showHint && (
              <p className="mt-1.5 text-xs font-semibold text-sky-800">
                İlk kelime: <span className="underline">{current.targetWords[0]}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={isAudioLoading}
              onClick={() => playSentenceAudio(current.correctSentence)}
              className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50 disabled:opacity-75 cursor-pointer"
            >
              {isAudioLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-sky-600" />
                  <span>Hazırlanıyor...</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-sky-600" />
                  <span>Dinle</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100/60 cursor-pointer"
            >
              <Lightbulb className="h-4 w-4" />
              <span>İpucu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Train Track Assembly Area */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropOnTrack}
        className={`relative overflow-hidden rounded-3xl border-2 bg-gradient-to-b from-sky-50/40 via-white to-amber-50/40 p-4 sm:p-6 ${
          status === 'correct'
            ? 'border-emerald-400'
            : status === 'wrong'
            ? 'border-rose-300 animate-shake'
            : 'border-dashed border-slate-300'
        }`}
      >
        <div
          className={`flex flex-wrap items-end gap-2 pb-4 ${
            status === 'correct' ? 'animate-train-chug' : ''
          }`}
        >
          <LocomotiveSvg chugging={status === 'correct'} />

          {/* Placed word wagons */}
          {placed.map((item, i) => {
            const isSlotCorrect =
              status === 'wrong' &&
              normalizeWord(item.word) === normalizeWord(current.targetWords[i]);
            const isSlotWrong = status === 'wrong' && !isSlotCorrect;
            const colorCls =
              status === 'correct'
                ? 'bg-emerald-600 border-emerald-700 text-white'
                : isSlotWrong
                ? 'bg-rose-500 border-rose-600 text-white'
                : WAGON_COLORS[i % WAGON_COLORS.length];

            return (
              <div key={item.uid} className="flex items-center">
                {/* Rail coupler bar */}
                <span aria-hidden="true" className="mr-1 h-1.5 w-2 rounded-full bg-slate-700" />
                <button
                  type="button"
                  onClick={() => handleRemoveWord(item.uid)}
                  disabled={status === 'correct'}
                  className={`btn-tactile relative flex min-h-[46px] flex-col items-center justify-center rounded-xl border-b-4 px-3.5 py-2 text-sm font-bold shadow-xs cursor-pointer disabled:cursor-default ${colorCls}`}
                >
                  <span className="flex items-center gap-1">
                    <span>{item.word}</span>
                    {status !== 'correct' && <X className="h-3.5 w-3.5 opacity-75" />}
                  </span>
                  {/* Wagon wheels */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2.5 left-2 h-3 w-3 rounded-full border-2 border-amber-400 bg-slate-900"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2.5 right-2 h-3 w-3 rounded-full border-2 border-amber-400 bg-slate-900"
                  />
                </button>
              </div>
            );
          })}

          {placed.length === 0 && (
            <div className="ml-2 pb-2 text-xs font-medium text-slate-400">
              Aşağıdaki vagon kelimelere dokun veya buraya sürükle...
            </div>
          )}
        </div>

        {/* Railroad Track */}
        <div className="h-2 w-full rounded-full bg-slate-700" />
        <div
          aria-hidden="true"
          className="mt-0.5 h-1.5 w-full"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, #92400E 0 12px, transparent 12px 24px)',
          }}
        />
      </div>

      {/* Mixed Word Wagons Pool */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
          <span className="font-semibold">Karışık Vagon Kelimeler</span>
          <button
            type="button"
            onClick={() => {
              setPlaced([]);
              setStatus('playing');
            }}
            disabled={placed.length === 0 || status === 'correct'}
            className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Temizle</span>
          </button>
        </div>

        <div className="flex min-h-[60px] flex-wrap items-center gap-2.5">
          {remainingPool.map((item) => (
            <button
              key={item.uid}
              type="button"
              draggable
              onDragStart={() => setDragUid(item.uid)}
              onDragEnd={() => setDragUid(null)}
              onClick={() => handlePlaceWord(item)}
              className="btn-tactile min-h-[46px] rounded-xl border-2 border-slate-200 border-b-4 bg-slate-50 px-4 py-2 font-display text-sm font-bold text-slate-900 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer sm:text-base"
            >
              {item.word}
            </button>
          ))}
          {remainingPool.length === 0 && (
            <span className="text-xs font-medium text-emerald-700">
              Tüm vagonlar eklendi! Şimdi “Kontrol Et” butonuna bas.
            </span>
          )}
        </div>

        {/* Action Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="text-xs font-semibold">
            {status === 'correct' && (
              <span className="text-emerald-700">
                Harika! Tren yola çıktı: “{current.correctSentence}”
              </span>
            )}
            {status === 'wrong' && (
              <span className="text-rose-600">
                Kırmızı vagonların sırasını değiştirip tekrar dene.
              </span>
            )}
          </div>

          {status === 'correct' ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer sm:w-auto"
            >
              {index + 1 >= sentences.length ? 'Sonucu Gör' : 'Sonraki Cümle'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCheck}
              disabled={placed.length !== current.targetWords.length}
              className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer sm:w-auto"
            >
              <Check className="h-4 w-4" />
              <span>Kontrol Et</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
