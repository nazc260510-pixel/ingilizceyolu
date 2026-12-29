import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  getUnitQuizQuestions,
  type UnitQuizQuestion,
} from '@/src/data/unitQuizData';
import type { UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';
import { recordGameHighScore } from './gameHighScores';

interface DialogueMasterGameProps {
  unit: UnitMeta;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const TOTAL_DIALOGUES = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function collectDialogueQuestions(unit: UnitMeta): UnitQuizQuestion[] {
  const seen = new Set<string>();
  const picked: UnitQuizQuestion[] = [];

  const pushMatches = (questions: UnitQuizQuestion[], onlyDialogue: boolean) => {
    for (const q of questions) {
      if (seen.has(q.id)) continue;
      if (onlyDialogue && (q.format !== 'dialogue' || !q.dialogueLines?.length)) continue;
      seen.add(q.id);
      picked.push(q);
    }
  };

  // Prefer dialogues from selected unit
  pushMatches(getUnitQuizQuestions(unit.grade, unit.unitNumber), true);

  // Fill from sibling units in the same grade so level matches 100%
  if (picked.length < TOTAL_DIALOGUES) {
    for (let u = 1; u <= 10; u += 1) {
      if (u === unit.unitNumber) continue;
      pushMatches(getUnitQuizQuestions(unit.grade, u), true);
      if (picked.length >= 12) break;
    }
  }

  // Fallback to any unit quiz question if still short
  if (picked.length < TOTAL_DIALOGUES) {
    pushMatches(getUnitQuizQuestions(unit.grade, unit.unitNumber), false);
  }

  return shuffle(picked).slice(0, TOTAL_DIALOGUES);
}

export function DialogueMasterGame({
  unit,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: DialogueMasterGameProps) {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => collectDialogueQuestions(unit), [unit, seed]);

  const [idx, setIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recordInfo, setRecordInfo] = useState<{ bestScore: number; isNewRecord: boolean }>({
    bestScore: 0,
    isNewRecord: false,
  });

  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const awardedRef = useRef(false);
  const current = questions[idx];
  const answered = pickedOption !== null;
  const isRight = answered && pickedOption === current?.correctIndex;

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const resetAudioState = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    setIsAudioPlaying(false);
    setAudioError(null);
  };

  const handleSelect = (optIdx: number) => {
    if (answered || !current) return;
    setPickedOption(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 100);
      setCorrectCount((c) => c + 1);
      playTone('correct');
    } else {
      playTone('wrong');
    }
  };

  const handleNext = () => {
    resetAudioState();
    if (idx + 1 >= questions.length) {
      const rec = recordGameHighScore('dialogue', score);
      setRecordInfo(rec);
      setFinished(true);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(Math.max(20, Math.round(score / 10)));
      }
      if (correctCount >= 3) onCelebrate();
      playTone('complete');
      return;
    }
    setIdx((i) => i + 1);
    setPickedOption(null);
  };

  const handleRestart = () => {
    resetAudioState();
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setIdx(0);
    setPickedOption(null);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleReadDialogue = () => {
    if (!current?.dialogueLines) return;
    if (isAudioPlaying || isAudioLoading) {
      resetAudioState();
      return;
    }
    setAudioError(null);
    const text = current.dialogueLines
      .map((line) => `${line.speaker}: ${line.text.replace(/_+/g, 'blank')}`)
      .join('\n');
    speakEnglish(
      text,
      LISTENING_NORMAL_RATE,
      () => {
        setIsAudioLoading(false);
        setIsAudioPlaying(true);
      },
      () => {
        setIsAudioLoading(false);
        setIsAudioPlaying(false);
      },
      {
        grade: unit.grade,
        onLoadingChange: (loading) => {
          setIsAudioLoading(loading);
          if (loading) setIsAudioPlaying(false);
        },
        onError: (msg) => {
          setAudioError(msg);
          setIsAudioLoading(false);
          setIsAudioPlaying(false);
        },
      }
    );
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          Bu sınıf için diyalog sorusu bulunamadı.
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
    const stars: 1 | 2 | 3 = correctCount >= 5 ? 3 : correctCount >= 3 ? 2 : 1;
    const accuracy = Math.round((correctCount / questions.length) * 100);
    return (
      <GameSummaryModal
        gameTitle="Dialogue Master · Diyalog Ustası"
        subtitle={`${unit.grade}. Sınıf · Seviye Uyumlu Diyaloglar`}
        stars={stars}
        score={score}
        xpEarned={Math.max(20, Math.round(score / 10))}
        bestScore={recordInfo.bestScore}
        isNewRecord={recordInfo.isNewRecord}
        stats={[
          { label: 'Doğru', value: `${correctCount} / ${questions.length}` },
          { label: 'Başarı', value: `%${accuracy}` },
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
          <span className="rounded-lg bg-orange-100 px-2.5 py-1 text-orange-800 tabular-nums">
            Diyalog {idx + 1} / {questions.length}
          </span>
          <span className="text-slate-600 tabular-nums">
            Doğru: <strong className="text-slate-900">{correctCount}</strong>
          </span>
        </div>
        <div className="font-display text-base font-bold text-orange-700 tabular-nums">
          {score} puan
        </div>
      </div>

      {/* Progress */}
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-orange-500 transition-all duration-300"
          style={{ width: `${Math.max(10, ((idx + (answered ? 1 : 0)) / questions.length) * 100)}%` }}
        />
      </div>

      {/* Main card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
            <MessageCircle className="h-4 w-4" />
            <span>{current.topic}</span>
          </div>
          {current.dialogueLines && (
            <button
              type="button"
              onClick={handleReadDialogue}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isAudioPlaying
                  ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isAudioLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-600" />
                  <span>Ses hazırlanıyor...</span>
                </>
              ) : isAudioPlaying ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  <span>Durdur</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-orange-600" />
                  <span>Diyalogu Dinle</span>
                </>
              )}
            </button>
          )}
        </div>

        {audioError && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}

        {/* Chat bubble style dialogue */}
        {current.dialogueLines ? (
          <div className="space-y-2.5 rounded-2xl border border-orange-100 bg-orange-50/40 p-4 sm:p-5">
            {current.dialogueLines.map((line, lIdx) => (
              <div
                key={`${line.speaker}-${lIdx}`}
                className={`flex ${lIdx % 2 === 1 ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm shadow-xs sm:text-base ${
                    lIdx % 2 === 1
                      ? 'rounded-tr-sm bg-white text-slate-900 ring-1 ring-orange-200'
                      : 'rounded-tl-sm bg-slate-900 text-white'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold ${
                      lIdx % 2 === 1 ? 'text-orange-700' : 'text-amber-300'
                    }`}
                  >
                    {line.speaker}
                  </div>
                  <p className="mt-0.5 leading-snug">{line.text}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          current.passage && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
              {current.passage}
            </div>
          )
        )}

        <h2 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {current.question}
        </h2>

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isCorrectOpt = optIdx === current.correctIndex;
            const isPicked = pickedOption === optIdx;

            let classes =
              'border-slate-200 bg-white text-slate-800 hover:border-orange-300 hover:bg-orange-50/40 cursor-pointer';
            let letterClasses = 'bg-slate-100 text-slate-700';

            if (answered) {
              if (isCorrectOpt) {
                classes = 'border-emerald-500 bg-emerald-50 text-emerald-950 cursor-default';
                letterClasses = 'bg-emerald-600 text-white';
              } else if (isPicked) {
                classes = 'border-rose-500 bg-rose-50 text-rose-950 cursor-default';
                letterClasses = 'bg-rose-600 text-white';
              } else {
                classes = 'border-slate-200 bg-slate-50 text-slate-500 cursor-default';
              }
            }

            return (
              <button
                key={`${current.id}-opt-${optIdx}`}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(optIdx)}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all sm:text-base ${classes}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${letterClasses}`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
                {answered && isCorrectOpt && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                {answered && isPicked && !isCorrectOpt && <XCircle className="h-5 w-5 shrink-0 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {/* Instant Turkish explanation */}
        {answered && (
          <div
            className={`animate-fade-up mt-5 rounded-2xl border-2 p-4 text-sm leading-relaxed ${
              isRight
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-rose-300 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="font-display text-base font-bold">
              {isRight ? 'Harika! Doğru Cevap' : 'Yanlış Cevap — Türkçe Açıklama'}
            </div>
            <p className="mt-1">{current.explanationTr}</p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 sm:text-sm cursor-pointer"
              >
                <span>{idx + 1 >= questions.length ? 'Sonucu Gör' : 'Sonraki Diyalog'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
