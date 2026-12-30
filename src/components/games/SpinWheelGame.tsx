import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Loader2, RotateCw, Volume2, XCircle, Zap } from 'lucide-react';
import type { UnitContent, UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone, playWheelTick } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';

interface SpinWheelGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

interface WheelSlice {
  label: string;
  sublabel?: string;
  points: number;
  isDouble?: boolean;
  color: string;
  textColor: string;
}

interface WheelQuestion {
  id: string;
  promptLabel: string;
  questionText: string;
  speakText?: string;
  options: string[];
  correctIndex: number;
  explanationTr: string;
}

const TOTAL_ROUNDS = 5;

const SLICES: WheelSlice[] = [
  { label: '100', sublabel: 'PUAN', points: 100, color: '#059669', textColor: '#FFFFFF' },
  { label: '250', sublabel: 'PUAN', points: 250, color: '#0EA5E9', textColor: '#FFFFFF' },
  { label: '150', sublabel: 'PUAN', points: 150, color: '#F59E0B', textColor: '#FFFFFF' },
  { label: '400', sublabel: 'SÜPER', points: 400, color: '#E11D48', textColor: '#FFFFFF' },
  { label: '200', sublabel: 'PUAN', points: 200, color: '#4F46E5', textColor: '#FFFFFF' },
  { label: '50', sublabel: 'PUAN', points: 50, color: '#10B981', textColor: '#FFFFFF' },
  { label: '300', sublabel: 'PUAN', points: 300, color: '#F97316', textColor: '#FFFFFF' },
  { label: '2x', sublabel: 'ŞANS', points: 200, isDouble: true, color: '#0F172A', textColor: '#FDE047' },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuestions(content: UnitContent): WheelQuestion[] {
  const pool: WheelQuestion[] = [];
  const vocab = content.vocabulary || [];

  // Vocabulary EN -> TR questions
  if (vocab.length >= 4) {
    const picked = shuffle(vocab).slice(0, 6);
    picked.forEach((item, idx) => {
      const distractors = shuffle(vocab.filter((v) => v.id !== item.id && v.tr !== item.tr))
        .slice(0, 3)
        .map((v) => v.tr);
      const rawOptions = shuffle([item.tr, ...distractors]);
      if (idx % 2 === 0) {
        pool.push({
          id: `vw-en-${item.id}`,
          promptLabel: 'İngilizce → Türkçe Anlamı',
          questionText: item.en,
          speakText: item.en,
          options: rawOptions,
          correctIndex: rawOptions.indexOf(item.tr),
          explanationTr: `${item.en}: ${item.tr} — ${item.exampleEn}`,
        });
      } else {
        const enDistractors = shuffle(vocab.filter((v) => v.id !== item.id && v.en !== item.en))
          .slice(0, 3)
          .map((v) => v.en);
        const enOptions = shuffle([item.en, ...enDistractors]);
        pool.push({
          id: `vw-tr-${item.id}`,
          promptLabel: 'Türkçe → İngilizce Karşılığı',
          questionText: item.tr,
          speakText: item.en,
          options: enOptions,
          correctIndex: enOptions.indexOf(item.en),
          explanationTr: `Doğru kelime: ${item.en} (${item.pronunciation})`,
        });
      }
    });
  }

  // Concise unit quiz items (skip very long tables)
  const shortQuiz = (content.quiz || []).filter(
    (q) => q.options.length >= 3 && q.question.length <= 130 && (!q.stimulus || q.stimulus.length <= 110)
  );
  shortQuiz.slice(0, 4).forEach((q) => {
    pool.push({
      id: `vw-q-${q.id}`,
      promptLabel: 'Ünite Sorusu',
      questionText: q.stimulus ? `${q.stimulus} — ${q.question}` : q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationTr: q.explanationTr,
    });
  });

  // Fallback from matching pairs if somehow short
  if (pool.length < TOTAL_ROUNDS && content.matching.length >= 4) {
    content.matching.forEach((m) => {
      const distractors = shuffle(content.matching.filter((x) => x.id !== m.id))
        .slice(0, 3)
        .map((x) => x.right);
      const options = shuffle([m.right, ...distractors]);
      pool.push({
        id: `vw-m-${m.id}`,
        promptLabel: 'Eşleştirme Sorusu',
        questionText: m.left,
        speakText: m.left,
        options,
        correctIndex: options.indexOf(m.right),
        explanationTr: `${m.left} = ${m.right}`,
      });
    });
  }

  return shuffle(pool).slice(0, TOTAL_ROUNDS);
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function slicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function SpinWheelGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: SpinWheelGameProps) {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => buildQuestions(content), [content, seed]);

  const [roundIndex, setRoundIndex] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'spinning' | 'question' | 'feedback' | 'done'>('ready');
  const [angle, setAngle] = useState(0);
  const [activeSlice, setActiveSlice] = useState<WheelSlice | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [doubleNext, setDoubleNext] = useState(false);
  const [lastPointsWon, setLastPointsWon] = useState(0);
  const [pointerBounce, setPointerBounce] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const rafRef = useRef<number | null>(null);
  const angleRef = useRef(0);
  const lastSliceRef = useRef<number>(-1);
  const awardedRef = useRef(false);

  const currentQuestion = questions[roundIndex];
  const sliceAngle = 360 / SLICES.length;

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      stopSpeaking();
    };
  }, []);

  const playQuestionAudio = (text: string) => {
    speakEnglish(
      text,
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

  const handleSpin = () => {
    if (phase !== 'ready' || !currentQuestion) return;
    setPhase('spinning');
    setSelectedOption(null);

    const targetSliceIdx = Math.floor(Math.random() * SLICES.length);
    const sliceCenter = targetSliceIdx * sliceAngle + sliceAngle / 2;
    const jitter = (Math.random() - 0.5) * (sliceAngle * 0.52);
    const desiredMod = (360 - (sliceCenter + jitter) + 360) % 360;
    const currentMod = ((angleRef.current % 360) + 360) % 360;
    const deltaMod = (desiredMod - currentMod + 360) % 360;
    const extraSpins = 5 + Math.floor(Math.random() * 2);
    const startAngle = angleRef.current;
    const totalDelta = extraSpins * 360 + deltaMod;
    const duration = 3200;
    const startTime = performance.now();

    lastSliceRef.current = Math.floor(((360 - currentMod) % 360) / sliceAngle);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3.6);
      const nextAngle = startAngle + totalDelta * eased;

      angleRef.current = nextAngle;
      setAngle(nextAngle);

      const norm = ((nextAngle % 360) + 360) % 360;
      const underPointer = Math.floor(((360 - norm) % 360) / sliceAngle) % SLICES.length;
      if (underPointer !== lastSliceRef.current) {
        lastSliceRef.current = underPointer;
        playWheelTick();
        setPointerBounce(true);
        window.setTimeout(() => setPointerBounce(false), 75);
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        const finalNorm = ((nextAngle % 360) + 360) % 360;
        const landedIdx = Math.floor(((360 - finalNorm) % 360) / sliceAngle) % SLICES.length;
        const landed = SLICES[landedIdx];
        setActiveSlice(landed);
        setPhase('question');
        if (currentQuestion.speakText) {
          playQuestionAudio(currentQuestion.speakText);
        }
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const handleAnswer = (optIdx: number) => {
    if (phase !== 'question' || !currentQuestion || !activeSlice) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentQuestion.correctIndex;

    if (isCorrect) {
      const multiplier = doubleNext || activeSlice.isDouble ? 2 : 1;
      const gained = activeSlice.points * multiplier;
      setScore((s) => s + gained);
      setLastPointsWon(gained);
      setCorrectCount((c) => c + 1);
      setDoubleNext(Boolean(activeSlice.isDouble));
      playTone('correct');
      onCelebrate();
    } else {
      setLastPointsWon(0);
      setDoubleNext(false);
      playTone('wrong');
    }

    setPhase('feedback');
  };

  const handleNextRound = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    if (roundIndex + 1 >= questions.length) {
      const computedXp = Math.max(20, Math.round(score / 18) + correctCount * 6);
      setEarnedXp(computedXp);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(computedXp);
      }
      playTone('complete');
      onCelebrate();
      setPhase('done');
    } else {
      setRoundIndex((r) => r + 1);
      setSelectedOption(null);
      setActiveSlice(null);
      setPhase('ready');
    }
  };

  const handleRestart = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setRoundIndex(0);
    setPhase('ready');
    setActiveSlice(null);
    setSelectedOption(null);
    setScore(0);
    setCorrectCount(0);
    setDoubleNext(false);
    setLastPointsWon(0);
    setEarnedXp(0);
  };

  if (phase === 'done') {
    const ratio = questions.length > 0 ? correctCount / questions.length : 0;
    const stars: 1 | 2 | 3 = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    return (
      <GameSummaryModal
        gameTitle="Çarkıfelek Kelime Avı"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={earnedXp}
        stats={[
          { label: 'Doğru', value: `${correctCount}/${questions.length}` },
          { label: 'Başarı', value: `%${Math.round(ratio * 100)}` },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Compact HUD row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm tabular-nums">
        <div className="flex items-center gap-3 text-slate-600">
          <span>
            Tur <strong className="text-slate-900">{roundIndex + 1}/{questions.length}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            Doğru <strong className="text-emerald-700">{correctCount}</strong>
          </span>
          {doubleNext && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-semibold text-amber-600">2x Bonus Aktif</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5 font-display text-lg font-bold text-slate-900">
          <Zap className="h-4 w-4 text-amber-500" />
          <span>{score} puan</span>
        </div>
      </div>

      {/* Main arena: wheel left, active card right on desktop */}
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Fortune Wheel */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="relative w-full max-w-[330px] select-none sm:max-w-[360px]">
            {/* Top indicator arrow */}
            <div
              className={`pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1 transition-transform duration-75 ${
                pointerBounce ? 'rotate-12 scale-110' : 'rotate-0'
              }`}
            >
              <svg width="34" height="36" viewBox="0 0 34 36" fill="none">
                <path
                  d="M17 35 L3 8 Q17 2 31 8 Z"
                  fill="#0F172A"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle cx="17" cy="11" r="3.5" fill="#FBBF24" />
              </svg>
            </div>

            {/* Spinning SVG Wheel */}
            <svg
              viewBox="0 0 360 360"
              className="h-auto w-full drop-shadow-md"
              role="img"
              aria-label="Renkli puan çarkı"
            >
              {/* Outer rim */}
              <circle cx="180" cy="180" r="168" fill="#0F172A" />
              <circle cx="180" cy="180" r="160" fill="#FFFFFF" />

              {/* Decorative rim bulbs */}
              {Array.from({ length: 16 }).map((_, i) => {
                const pt = polarToCartesian(180, 180, 164, i * 22.5);
                return (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.2"
                    fill={i % 2 === 0 ? '#FDE047' : '#FFFFFF'}
                  />
                );
              })}

              <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '180px 180px' }}>
                {SLICES.map((slice, idx) => {
                  const start = idx * sliceAngle;
                  const end = start + sliceAngle;
                  const mid = start + sliceAngle / 2;
                  const labelPt = polarToCartesian(180, 180, 108, mid);
                  const subPt = polarToCartesian(180, 180, 82, mid);

                  return (
                    <g key={idx}>
                      <path
                        d={slicePath(180, 180, 155, start, end)}
                        fill={slice.color}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={slice.textColor}
                        fontSize="24"
                        fontWeight="800"
                        fontFamily="Outfit, sans-serif"
                        transform={`rotate(${mid}, ${labelPt.x}, ${labelPt.y})`}
                      >
                        {slice.label}
                      </text>
                      {slice.sublabel && (
                        <text
                          x={subPt.x}
                          y={subPt.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={slice.textColor}
                          fillOpacity="0.88"
                          fontSize="10"
                          fontWeight="700"
                          letterSpacing="0.8"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          transform={`rotate(${mid}, ${subPt.x}, ${subPt.y})`}
                        >
                          {slice.sublabel}
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* Center decorative ring */}
                <circle cx="180" cy="180" r="38" fill="#FFFFFF" />
                <circle cx="180" cy="180" r="32" fill="#FDE68A" />
              </g>
            </svg>

            {/* Center spin button */}
            <button
              type="button"
              onClick={handleSpin}
              disabled={phase !== 'ready'}
              className={`btn-tactile absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white font-display text-xs font-bold shadow-lg cursor-pointer sm:h-[72px] sm:w-[72px] sm:text-sm ${
                phase === 'ready'
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-800 text-amber-300 cursor-default'
              }`}
              aria-label="Çarkı çevir"
            >
              {phase === 'spinning' ? '...' : 'ÇEVİR'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleSpin}
            disabled={phase !== 'ready'}
            className={`btn-tactile mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold shadow-sm cursor-pointer ${
              phase === 'ready'
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <RotateCw className={`h-4 w-4 ${phase === 'spinning' ? 'animate-spin' : ''}`} />
            <span>
              {phase === 'ready'
                ? 'Çarkı Çevir'
                : phase === 'spinning'
                ? 'Çark dönüyor...'
                : 'Soruyu cevapla'}
            </span>
          </button>
        </div>

        {/* Question / Prompt Card */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            {(phase === 'ready' || phase === 'spinning') && (
              <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
                <div className="text-xs font-semibold text-emerald-700">
                  {phase === 'spinning' ? 'Şansın dönüyor!' : 'Hazır mısın?'}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                  {phase === 'spinning'
                    ? 'Bakalım kaç puan gelecek...'
                    : 'Önce çarkı çevir ve puanını yakala!'}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  Çark durduğunda <strong>{unit.title}</strong> ünitesinden bir İngilizce kelime veya
                  soru açılacak. Doğru bilirsen çarktaki puan senin olur!
                </p>
              </div>
            )}

            {(phase === 'question' || phase === 'feedback') && currentQuestion && activeSlice && (
              <div className="animate-fade-up">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-500">
                    {currentQuestion.promptLabel}
                  </span>
                  <span className="font-bold text-amber-600 tabular-nums">
                    {activeSlice.isDouble
                      ? `2x Şans! (${activeSlice.points * 2} puan)`
                      : `${activeSlice.points * (doubleNext ? 2 : 1)} puanlık soru`}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {currentQuestion.questionText}
                  </h3>
                  {currentQuestion.speakText && (
                    <button
                      type="button"
                      disabled={isAudioLoading}
                      onClick={() => playQuestionAudio(currentQuestion.speakText!)}
                      aria-label="Kelimeyi seslendir"
                      className="btn-tactile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-75 cursor-pointer"
                    >
                      {isAudioLoading ? (
                        <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
                      ) : (
                        <Volume2 className="h-5 w-5" />
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const showResult = phase === 'feedback';

                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/50';
                    if (showResult) {
                      if (isCorrect) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 animate-pop';
                      } else if (isPicked && !isCorrect) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900 animate-shake';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={phase === 'feedback'}
                        onClick={() => handleAnswer(idx)}
                        className={`btn-tactile flex min-h-[52px] items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span className="leading-snug">{opt}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {phase === 'feedback' && (
                  <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <div
                      className={`text-sm font-bold ${
                        selectedOption === currentQuestion.correctIndex
                          ? 'text-emerald-700'
                          : 'text-rose-600'
                      }`}
                    >
                      {selectedOption === currentQuestion.correctIndex
                        ? `Doğru! +${lastPointsWon} puan kazandın`
                        : 'Bu sefer olmadı, doğrusu yukarıda işaretli.'}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {currentQuestion.explanationTr}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextRound}
                      className="btn-tactile mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer sm:w-auto"
                    >
                      {roundIndex + 1 >= questions.length ? 'Sonucu Gör' : 'Sonraki Tur'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
