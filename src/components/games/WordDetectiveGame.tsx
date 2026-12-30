import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getUnitContent, getUnitsByGrade } from '@/src/data/curriculumData';
import type { UnitContent, UnitMeta, VocabItem } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';
import { recordGameHighScore } from './gameHighScores';

interface WordDetectiveGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_LIVES = 6;
const TOTAL_CASES = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isCleanWord(en: string): boolean {
  const trimmed = en.trim();
  return /^[A-Za-z]{3,12}$/.test(trimmed);
}

function collectDetectiveWords(unit: UnitMeta, content: UnitContent): VocabItem[] {
  const seen = new Set<string>();
  const list: VocabItem[] = [];

  const push = (items: VocabItem[]) => {
    for (const v of items) {
      if (!v.en || !v.tr || !isCleanWord(v.en)) continue;
      const key = v.en.toUpperCase().trim();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({ ...v, en: v.en.trim() });
    }
  };

  push(content.vocabulary || []);

  if (list.length < TOTAL_CASES) {
    for (const sib of getUnitsByGrade(unit.grade)) {
      if (sib.id === unit.id) continue;
      const sibContent = getUnitContent(sib.id);
      if (sibContent) push(sibContent.vocabulary || []);
      if (list.length >= 15) break;
    }
  }

  return shuffle(list).slice(0, TOTAL_CASES);
}

export function WordDetectiveGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: WordDetectiveGameProps) {
  const [seed, setSeed] = useState(0);
  const words = useMemo(() => collectDetectiveWords(unit, content), [unit, content, seed]);

  const [caseIdx, setCaseIdx] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [wrongCount, setWrongCount] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recordInfo, setRecordInfo] = useState<{ bestScore: number; isNewRecord: boolean }>({
    bestScore: 0,
    isNewRecord: false,
  });

  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const awardedRef = useRef(false);
  const current = words[caseIdx];

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const playWordAudio = (word: string) => {
    speakEnglish(
      word,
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
  const targetUpper = current ? current.en.toUpperCase() : '';
  const uniqueLetters = useMemo(() => Array.from(new Set(targetUpper.split(''))), [targetUpper]);

  const isWon = current ? uniqueLetters.every((ch) => guessed.includes(ch)) : false;
  const isLost = wrongCount >= MAX_LIVES;
  const roundOver = isWon || isLost;
  const livesLeft = Math.max(0, MAX_LIVES - wrongCount);

  const handleGuess = (letter: string) => {
    if (!current || roundOver || guessed.includes(letter)) return;
    const nextGuessed = [...guessed, letter];
    setGuessed(nextGuessed);

    if (targetUpper.includes(letter)) {
      playTone('correct');
      const nowWon = uniqueLetters.every((ch) => nextGuessed.includes(ch));
      if (nowWon) {
        const gained = 60 + livesLeft * 15 - (hintUsed ? 15 : 0);
        setScore((s) => s + Math.max(30, gained));
        setSolvedCount((c) => c + 1);
        playWordAudio(current.en);
      }
    } else {
      setWrongCount((w) => w + 1);
      playTone('wrong');
    }
  };

  const handleHint = () => {
    if (!current || roundOver || hintUsed) return;
    const unrevealed = uniqueLetters.filter((ch) => !guessed.includes(ch));
    if (unrevealed.length === 0) return;
    const pick = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    setHintUsed(true);
    handleGuess(pick);
  };

  const handleNext = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    if (caseIdx + 1 >= words.length) {
      const rec = recordGameHighScore('detective', score);
      setRecordInfo(rec);
      setFinished(true);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(Math.max(20, Math.round(score / 10)));
      }
      if (solvedCount >= 3) onCelebrate();
      playTone('complete');
      return;
    }
    setCaseIdx((i) => i + 1);
    setGuessed([]);
    setWrongCount(0);
    setHintUsed(false);
  };

  const handleRestart = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setCaseIdx(0);
    setGuessed([]);
    setWrongCount(0);
    setHintUsed(false);
    setScore(0);
    setSolvedCount(0);
    setFinished(false);
  };

  if (words.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          Bu ünite için uygun tekil kelime bulunamadı.
        </p>
        <button
          type="button"
          onClick={onBackToHub}
          className="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Oyunlara Dön
        </button>
      </div>
    );
  }

  if (finished) {
    const stars: 1 | 2 | 3 = solvedCount >= 5 ? 3 : solvedCount >= 3 ? 2 : 1;
    return (
      <GameSummaryModal
        gameTitle="Word Detective · Kelime Dedektifi"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={Math.max(20, Math.round(score / 10))}
        bestScore={recordInfo.bestScore}
        isNewRecord={recordInfo.isNewRecord}
        stats={[
          { label: 'Çözülen Kelime', value: `${solvedCount} / ${words.length}` },
          { label: 'En Yüksek', value: String(recordInfo.bestScore) },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3 text-xs font-bold text-slate-700 sm:text-sm">
          <span className="rounded-lg bg-teal-100 px-2.5 py-1 text-teal-800 tabular-nums">
            Kelime {caseIdx + 1} / {words.length}
          </span>
          <div className="flex items-center gap-0.5" aria-label={`Kalan hak: ${livesLeft}`}>
            {Array.from({ length: MAX_LIVES }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-4 w-4 transition-all ${
                  idx < livesLeft
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="font-display text-base font-bold text-teal-700 tabular-nums">
          {score} puan
        </div>
      </div>

      {/* Main Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Türkçe İpucu
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {current.tr}
          </h2>
          <div className="mt-1.5 text-xs font-medium text-slate-500">
            Kategori: {current.category} · {targetUpper.length} harf
          </div>
        </div>

        {/* Secret word slots */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {targetUpper.split('').map((ch, idx) => {
            const show = guessed.includes(ch) || isLost;
            return (
              <span
                key={`${caseIdx}-${idx}`}
                className={`flex h-11 w-9 items-center justify-center rounded-xl border-2 font-display text-xl font-bold uppercase transition-all sm:h-14 sm:w-12 sm:text-2xl ${
                  isLost && !guessed.includes(ch)
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : show
                    ? 'border-teal-500 bg-teal-50 text-teal-900'
                    : 'border-slate-300 bg-slate-50 text-transparent'
                }`}
              >
                {show ? ch : '_'}
              </span>
            );
          })}
        </div>

        {/* Outcome feedback */}
        {roundOver && (
          <div
            className={`animate-fade-up mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 ${
              isWon
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-rose-300 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-2.5 text-sm">
              {isWon ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
              <div>
                <div className="font-bold">
                  {isWon ? 'Harika dedektiflik!' : 'Bu sefer olmadı!'}
                </div>
                <div>
                  Kelime: <strong>{current.en}</strong> ({current.tr})
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isAudioLoading}
                onClick={() => playWordAudio(current.en)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-75 cursor-pointer"
              >
                {isAudioLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                    <span>Hazırlanıyor...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>Dinle</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer sm:text-sm"
              >
                <span>{caseIdx + 1 >= words.length ? 'Sonucu Gör' : 'Sonraki'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Touch-friendly On-Screen Keyboard */}
        {!roundOver && (
          <div className="mt-7">
            <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9 sm:gap-2">
              {ALPHABET.map((letter) => {
                const picked = guessed.includes(letter);
                const hit = picked && targetUpper.includes(letter);
                const miss = picked && !targetUpper.includes(letter);

                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={picked}
                    onClick={() => handleGuess(letter)}
                    className={`flex h-11 items-center justify-center rounded-xl border font-display text-sm font-bold transition-all sm:h-12 sm:text-base ${
                      hit
                        ? 'border-emerald-400 bg-emerald-500 text-white cursor-default'
                        : miss
                        ? 'border-rose-200 bg-rose-50 text-rose-400 opacity-60 cursor-default'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 hover:bg-teal-50 active:scale-95 cursor-pointer'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                disabled={hintUsed}
                onClick={handleHint}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer sm:text-sm"
              >
                <Lightbulb className="h-4 w-4 text-amber-600" />
                <span>{hintUsed ? 'İpucu Kullanıldı' : 'Harf İpucu Al'}</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
