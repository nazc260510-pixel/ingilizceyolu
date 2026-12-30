import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RotateCcw,
  Square,
  Turtle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { GradeLevel, ListeningContent } from '@/src/types/curriculum';
import { setActivePlaybackRate, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';

interface ListeningModuleProps {
  grade?: GradeLevel;
  content: ListeningContent;
  completed: boolean;
  onComplete: () => void;
}

export function ListeningModule({
  grade,
  content,
  completed,
  onComplete,
}: ListeningModuleProps) {
  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1.0>(1.0);
  const [activeSource, setActiveSource] = useState<'script' | 'order' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Word-order listening challenge state
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [orderChecked, setOrderChecked] = useState<boolean | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSpeedSelect = (rate: 0.75 | 1.0) => {
    setPlaybackRate(rate);
    setActivePlaybackRate(rate);
  };

  const handlePlay = (
    rate: 0.75 | 1.0,
    text: string = content.script,
    source: 'script' | 'order' = 'script'
  ) => {
    setPlaybackRate(rate);
    setActiveSource(source);
    speakEnglish(
      text,
      rate,
      () => {
        setIsLoading(false);
        setIsPlaying(true);
      },
      () => {
        setIsLoading(false);
        setIsPlaying(false);
        setActiveSource(null);
      },
      {
        grade,
        onLoadingChange: (loading) => {
          setIsLoading(loading);
          if (loading) setIsPlaying(false);
        },
      }
    );
  };

  const handleStop = () => {
    stopSpeaking();
    setIsLoading(false);
    setIsPlaying(false);
    setActiveSource(null);
  };

  const handlePickAnswer = (qId: string, idx: number, correctIdx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
    playTone(idx === correctIdx ? 'correct' : 'wrong');
  };

  const builtSentence = selectedIndices.map((i) => content.orderTask.words[i]).join(' ');

  const handleToggleWord = (wordIdx: number) => {
    if (orderChecked === true) return;
    setOrderChecked(null);
    setSelectedIndices((prev) =>
      prev.includes(wordIdx) ? prev.filter((x) => x !== wordIdx) : [...prev, wordIdx]
    );
  };

  const handleCheckOrder = () => {
    const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    const ok = normalize(builtSentence) === normalize(content.orderTask.audioText);
    setOrderChecked(ok);
    playTone(ok ? 'correct' : 'wrong');
  };

  const allQuestionsAnswered = content.questions.every((q) => answers[q.id] !== undefined);
  const canComplete = allQuestionsAnswered && orderChecked === true;

  return (
    <div className="space-y-6">
      {/* Audio Player Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={showScript}
            onClick={() => setShowScript((s) => !s)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setShowScript((s) => !s);
              }
            }}
            className="min-w-0 flex-1 cursor-pointer select-none rounded-xl transition-colors hover:bg-slate-50/70 p-1 -m-1"
          >
            <div className="text-xs font-semibold text-sky-700">Dinleme Parçası</div>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">{content.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{content.contextTr}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isTeacher && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTeacherKey((v) => !v);
                }}
                className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  showTeacherKey
                    ? 'border-amber-300 bg-amber-100 text-amber-950'
                    : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>{showTeacherKey ? 'Cevap & Çeviriyi Gizle' : 'Cevapları Göster / Çeviriyi Aç'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowScript((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {showScript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showScript ? 'Metni Gizle' : 'Metni Göster'}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isLoading && activeSource === 'script'}
            onClick={() => handlePlay(playbackRate, content.script, 'script')}
            className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-75 cursor-pointer"
          >
            {isLoading && activeSource === 'script' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Ses hazırlanıyor...
              </>
            ) : (
              <>
                <Volume2
                  className={`h-4 w-4 ${isPlaying && activeSource === 'script' ? 'animate-pulse' : ''}`}
                />
                {isPlaying && activeSource === 'script' ? 'Tekrar Başlat' : 'Dinle'}
              </>
            )}
          </button>

          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1"
            role="group"
            aria-label="Dinleme hızı"
          >
            <button
              type="button"
              onClick={() => handleSpeedSelect(0.75)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                playbackRate === 0.75
                  ? 'bg-white text-sky-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Tane tane dinleme (0.75x)"
            >
              <Turtle className="h-3.5 w-3.5" />
              0.75x
            </button>
            <button
              type="button"
              onClick={() => handleSpeedSelect(1.0)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                playbackRate === 1.0
                  ? 'bg-white text-sky-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Normal hız (1.0x)"
            >
              1.0x
            </button>
          </div>

          {(isPlaying || isLoading) && (
            <button
              type="button"
              onClick={handleStop}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Durdur
            </button>
          )}
        </div>

        {(showScript || (isTeacher && showTeacherKey)) && (
          <div className="animate-fade-up mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <div className="font-medium leading-relaxed text-slate-900">{content.script}</div>
            <div className="mt-2 border-t border-slate-200 pt-2 text-xs leading-relaxed text-slate-600">
              {content.scriptTr}
            </div>
          </div>
        )}
      </section>

      {/* Comprehension Questions */}
      <section className="space-y-4">
        <h3 className="font-display text-lg font-bold text-slate-900">Dinlediğini Anlama Soruları</h3>
        {content.questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-sm font-bold text-slate-900">
                {qIdx + 1}. {q.question}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const right = optIdx === q.correctIndex;
                  return (
                    <button
                      key={`${q.id}-opt-${optIdx}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickAnswer(q.id, optIdx, q.correctIndex)}
                      className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                        answered && right
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : answered && chosen && !right
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={`mt-3 flex items-start gap-2 text-xs font-medium ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {isCorrect ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>{q.explanationTr}</span>
                </div>
              )}
              {isTeacher && showTeacherKey && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs text-amber-950">
                  <span className="font-bold">Doğru Cevap: </span>
                  <span className="font-semibold text-emerald-800">{q.options[q.correctIndex]}</span>
                  <span className="mx-1.5 text-amber-400">·</span>
                  <span>{q.explanationTr}</span>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Word Order Listening Task */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">Duyduğun Cümleyi Sırala</h3>
            <p className="mt-0.5 text-xs text-slate-600">
              İpucu: {content.orderTask.translationTr}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isLoading && activeSource === 'order'}
              onClick={() => handlePlay(1.0, content.orderTask.audioText, 'order')}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-75 cursor-pointer"
            >
              {isLoading && activeSource === 'order' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Hazırlanıyor...
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  Cümleyi Çal (1.0x)
                </>
              )}
            </button>
            <button
              type="button"
              disabled={isLoading && activeSource === 'order'}
              onClick={() => handlePlay(0.75, content.orderTask.audioText, 'order')}
              className="btn-tactile inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-75 cursor-pointer"
            >
              <Turtle className="h-3.5 w-3.5" />
              0.75x
            </button>
          </div>
        </div>

        {/* Selected area */}
        <div
          className={`mt-4 flex min-h-[58px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3 ${
            orderChecked === true
              ? 'border-emerald-400 bg-emerald-50 border-solid'
              : orderChecked === false
              ? 'border-rose-400 bg-rose-50 border-solid'
              : 'border-slate-300 bg-slate-50'
          }`}
        >
          {selectedIndices.length === 0 ? (
            <span className="text-xs text-slate-400">Aşağıdaki kelime bloklarına sırayla tıkla...</span>
          ) : (
            selectedIndices.map((wordIdx) => (
              <button
                key={`sel-${wordIdx}`}
                type="button"
                onClick={() => handleToggleWord(wordIdx)}
                className="rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 shadow-2xs hover:bg-rose-50 cursor-pointer"
              >
                {content.orderTask.words[wordIdx]}
              </button>
            ))
          )}
        </div>

        {/* Bank */}
        <div className="mt-3 flex flex-wrap gap-2">
          {content.orderTask.words.map((word, idx) => {
            const used = selectedIndices.includes(idx);
            return (
              <button
                key={`bank-${idx}`}
                type="button"
                disabled={used || orderChecked === true}
                onClick={() => handleToggleWord(idx)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                  used
                    ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-default'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50 cursor-pointer'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={selectedIndices.length === 0 || orderChecked === true}
              onClick={handleCheckOrder}
              className="btn-tactile rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              Kontrol Et
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedIndices([]);
                setOrderChecked(null);
              }}
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Temizle
            </button>
          </div>

          {orderChecked === true && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Harika! Doğru sıralama.
            </span>
          )}
          {orderChecked === false && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <XCircle className="h-4 w-4" /> Tam değil, cümleyi tekrar dinleyip dene.
            </span>
          )}
        </div>

        {isTeacher && showTeacherKey && (
          <div className="animate-fade-up mt-4 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-950">
            <span className="font-bold">Öğretmen Cevap Anahtarı (Doğru Sıralama): </span>
            <span className="font-semibold text-emerald-800">{content.orderTask.audioText}</span>
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm text-slate-600">
          {completed
            ? 'Dinleme modülünü tamamladın!'
            : canComplete
            ? 'Tüm dinleme görevleri doğru! Puanını alabilirsin.'
            : 'Soruları yanıtlayıp cümle sıralamasını tamamlayınca bu modülü bitirebilirsin.'}
        </div>
        <button
          type="button"
          onClick={onComplete}
          className={`btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            completed
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              : canComplete
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {completed ? 'Tamamlandı (+XP)' : 'Dinlemeyi Tamamladım'}
        </button>
      </div>
    </div>
  );
}
