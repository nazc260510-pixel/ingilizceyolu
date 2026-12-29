import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Keyboard,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Square,
  Turtle,
  Volume2,
} from 'lucide-react';
import type { GradeLevel, SpeakingItem } from '@/src/types/curriculum';
import {
  LISTENING_NORMAL_RATE,
  LISTENING_SLOW_RATE,
  getSpeechRecognitionConstructor,
  scorePronunciation,
  speakEnglish,
  startListeningSpeech,
  stopSpeaking,
  type WordComparison,
} from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';

interface SpeakingModuleProps {
  grade?: GradeLevel;
  items: SpeakingItem[];
  completed: boolean;
  onComplete: () => void;
}

export function SpeakingModule({ grade, items, completed, onComplete }: SpeakingModuleProps) {
  const [step, setStep] = useState(0);
  const [practiceMode, setPracticeMode] = useState<'mic' | 'alt'>(
    getSpeechRecognitionConstructor() ? 'mic' : 'alt'
  );
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ score: number; comparisons: WordComparison[] } | null>(null);
  const [altInput, setAltInput] = useState('');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeAudioRate, setActiveAudioRate] = useState<number | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  const current = items[step];

  useEffect(() => {
    return () => {
      stopRef.current?.();
      stopSpeaking();
    };
  }, []);

  const handlePlaySentence = (rate: typeof LISTENING_NORMAL_RATE | typeof LISTENING_SLOW_RATE) => {
    setAudioError(null);
    setActiveAudioRate(rate);
    speakEnglish(
      current.sentence,
      rate,
      () => {
        setIsAudioLoading(false);
        setIsAudioPlaying(true);
      },
      () => {
        setIsAudioLoading(false);
        setIsAudioPlaying(false);
        setActiveAudioRate(null);
      },
      {
        grade,
        onLoadingChange: (loading) => {
          setIsAudioLoading(loading);
          if (loading) setIsAudioPlaying(false);
        },
        onError: (msg) => {
          setAudioError(msg);
          setIsAudioLoading(false);
          setIsAudioPlaying(false);
          setActiveAudioRate(null);
        },
      }
    );
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    setIsAudioPlaying(false);
    setActiveAudioRate(null);
  };

  const handleToggleMic = () => {
    if (isRecording) {
      stopRef.current?.();
      setIsRecording(false);
      return;
    }

    setErrorMsg(null);
    setTranscript('');
    setResult(null);
    setIsRecording(true);

    const stopFn = startListeningSpeech(
      (spokenText, isFinal) => {
        setTranscript(spokenText);
        if (isFinal && spokenText.trim()) {
          const scored = scorePronunciation(current.sentence, spokenText);
          setResult(scored);
          if (scored.score >= 60) {
            playTone('correct');
            setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
          } else {
            playTone('wrong');
          }
        }
      },
      (msg) => {
        setErrorMsg(msg);
        setPracticeMode('alt');
      },
      () => {
        setIsRecording(false);
      }
    );

    if (stopFn) {
      stopRef.current = stopFn;
    } else {
      setIsRecording(false);
    }
  };

  const handleCheckAlt = () => {
    if (!altInput.trim()) return;
    const scored = scorePronunciation(current.sentence, altInput);
    setResult(scored);
    if (scored.score >= 70) {
      playTone('correct');
      setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
    } else {
      playTone('wrong');
    }
  };

  const handleSelectStep = (idx: number) => {
    stopRef.current?.();
    handleStopAudio();
    setAudioError(null);
    setIsRecording(false);
    setStep(idx);
    setTranscript('');
    setAltInput('');
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Mode switch & step dots */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setPracticeMode('mic')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              practiceMode === 'mic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            Mikrofonla Pratik
          </button>
          <button
            type="button"
            onClick={() => setPracticeMode('alt')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              practiceMode === 'alt' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            Alternatif Pratik
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectStep(idx)}
              className={`h-8 w-8 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                idx === step
                  ? 'bg-slate-900 text-white'
                  : completedSteps.includes(idx)
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-200/70 text-slate-600 hover:bg-slate-300/70'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="text-xs font-semibold text-teal-700">
          Cümle {step + 1} / {items.length} · Odak kelime: {current.focusWord}
        </div>
        <div className="mt-3 font-display text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
          {current.sentence}
        </div>
        <p className="mt-2 text-sm text-slate-600">{current.translationTr}</p>
        <div className="mt-3 rounded-xl bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900 border border-amber-200/70">
          Telaffuz ipucu: {current.phoneticTip}
        </div>

        {/* Listen Controls */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isAudioLoading && activeAudioRate === LISTENING_NORMAL_RATE}
            onClick={() => handlePlaySentence(LISTENING_NORMAL_RATE)}
            className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200 disabled:opacity-75 cursor-pointer"
          >
            {isAudioLoading && activeAudioRate === LISTENING_NORMAL_RATE ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                Ses hazırlanıyor...
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-emerald-600" />
                Önce Dinle
              </>
            )}
          </button>
          <button
            type="button"
            disabled={isAudioLoading && activeAudioRate === LISTENING_SLOW_RATE}
            onClick={() => handlePlaySentence(LISTENING_SLOW_RATE)}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-75 cursor-pointer"
          >
            {isAudioLoading && activeAudioRate === LISTENING_SLOW_RATE ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Hazırlanıyor...
              </>
            ) : (
              <>
                <Turtle className="h-4 w-4" />
                Yavaş Dinle
              </>
            )}
          </button>
          {(isAudioPlaying || isAudioLoading) && (
            <button
              type="button"
              onClick={handleStopAudio}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Durdur
            </button>
          )}
        </div>

        {audioError && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
            {errorMsg}
          </div>
        )}

        {/* Mic or Alternative Practice Area */}
        <div className="mt-6 border-t border-slate-100 pt-6">
          {practiceMode === 'mic' ? (
            <div className="flex flex-col items-center text-center">
              <button
                type="button"
                onClick={handleToggleMic}
                className={`btn-tactile flex h-20 w-20 items-center justify-center rounded-full text-white shadow-md cursor-pointer ${
                  isRecording
                    ? 'bg-rose-600 ring-8 ring-rose-100'
                    : 'bg-teal-600 hover:bg-teal-700'
                }`}
                aria-label={isRecording ? 'Kaydı durdur' : 'Konuşmaya başla'}
              >
                {isRecording ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
              </button>
              <div className="mt-3 text-sm font-semibold text-slate-700">
                {isRecording ? 'Dinliyorum... Cümleyi net şekilde oku' : 'Mikrofona bas ve cümleyi tekrarla'}
              </div>
              {transcript && (
                <div className="mt-3 rounded-xl bg-slate-50 px-4 py-2 text-sm text-slate-800 border border-slate-200">
                  Duyulan: <span className="font-semibold">“{transcript}”</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-600">
                Alternatif Telaffuz Pratiği: Cümleyi sesli olarak 2 kez oku, ardından duyduğun/hatırladığın halini aşağıya yaz veya doğrudan “Sesli Tekrar Ettim” de.
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={altInput}
                  onChange={(e) => setAltInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheckAlt()}
                  placeholder="İngilizce cümleyi buraya yaz..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCheckAlt}
                  className="btn-tactile rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Kontrol Et
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setResult(scorePronunciation(current.sentence, current.sentence));
                  playTone('correct');
                  setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Yüksek sesle tekrar ettim, bu cümleyi tamamla
              </button>
            </div>
          )}
        </div>

        {/* Result & Word-by-word feedback */}
        {result && (
          <div
            className={`animate-fade-up mt-6 rounded-2xl border p-4 ${
              result.score >= 70
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold">
                Telaffuz Doğruluk Skoru: %{result.score}
              </span>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setTranscript('');
                  setAltInput('');
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold opacity-80 hover:opacity-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Yeniden dene
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.comparisons.map((c, idx) => (
                <span
                  key={idx}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold ${
                    c.matched
                      ? 'bg-white text-emerald-700 border border-emerald-200'
                      : 'bg-white text-rose-700 border border-rose-200'
                  }`}
                >
                  {c.word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm text-slate-600 tabular-nums">
          Tamamlanan cümle: {completedSteps.length} / {items.length}
        </div>
        <button
          type="button"
          onClick={onComplete}
          className={`btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            completed
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {completed ? 'Tamamlandı (+XP)' : 'Konuşma Pratiğini Tamamla'}
        </button>
      </div>
    </div>
  );
}
