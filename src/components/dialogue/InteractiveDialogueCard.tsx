import { useState, useCallback, useEffect } from 'react';
import {
  KeyRound,
  Languages,
  MessageSquareQuote,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { GradeLevel, GrammarDialogueLine } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { formatBilingualTitle } from '@/src/utils/bilingualTitles';

interface InteractiveDialogueCardProps {
  grade?: GradeLevel;
  dialogue: {
    title: string;
    lines: GrammarDialogueLine[];
  };
  onComplete?: () => void;
}

export function InteractiveDialogueCard({ grade, dialogue }: InteractiveDialogueCardProps) {
  const { isTeacher } = useTeacherMode();
  const [openTranslations, setOpenTranslations] = useState<Record<number, boolean>>({});
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [activeSpeakingIdx, setActiveSpeakingIdx] = useState<number | null>(null);

  const lines = dialogue.lines || [];
  const firstSpeaker = lines[0]?.speaker || 'A';

  // Toggle single line translation
  const toggleTranslation = (idx: number) => {
    setOpenTranslations((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // Toggle all translations
  const areAllOpen = lines.length > 0 && lines.every((_, idx) => openTranslations[idx]);
  const handleToggleAllTranslations = () => {
    if (areAllOpen) {
      setOpenTranslations({});
    } else {
      const all: Record<number, boolean> = {};
      lines.forEach((_, idx) => {
        all[idx] = true;
      });
      setOpenTranslations(all);
    }
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Play full dialogue using the shared TTS engine
  const handlePlayFullDialogue = useCallback(() => {
    if (isPlayingAll) {
      stopSpeaking();
      setIsPlayingAll(false);
      setActiveSpeakingIdx(null);
      return;
    }

    if (lines.length === 0) return;

    const fullDialogueScript = lines
      .map((line) => `${line.speaker}: ${line.en}`)
      .join('\n');

    setIsPlayingAll(true);
    setActiveSpeakingIdx(null);
    speakEnglish(
      fullDialogueScript,
      LISTENING_NORMAL_RATE,
      () => setIsPlayingAll(true),
      () => {
        setIsPlayingAll(false);
        setActiveSpeakingIdx(null);
      },
      { grade }
    );
  }, [grade, isPlayingAll, lines]);

  // Single line speaker
  const handleSpeakLine = (idx: number, text: string) => {
    stopSpeaking();
    setIsPlayingAll(false);
    setActiveSpeakingIdx(idx);
    speakEnglish(
      text,
      LISTENING_NORMAL_RATE,
      () => setActiveSpeakingIdx(idx),
      () => setActiveSpeakingIdx((prev) => (prev === idx ? null : prev)),
      { grade }
    );
  };

  if (lines.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7">
      {/* Header bar */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-[#0F766E]">
            <MessageSquareQuote className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                Etkileşimli Diyalog
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                <Sparkles className="h-3 w-3" />
                Rol Yapma & Okuma
              </span>
            </div>
            <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-slate-900">
              {formatBilingualTitle(dialogue.title || 'Diyalog / Okuma')}
            </h3>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Teacher-Only One-Click Translation Reveal */}
          {isTeacher && (
            <button
              type="button"
              onClick={handleToggleAllTranslations}
              className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                areAllOpen
                  ? 'border-amber-300 bg-amber-100 text-amber-950'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{areAllOpen ? 'Çeviriyi Gizle' : 'Çeviriyi Aç'}</span>
            </button>
          )}

          {/* Listen full dialogue */}
          <button
            type="button"
            onClick={handlePlayFullDialogue}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
              isPlayingAll
                ? 'bg-rose-600 text-white shadow-xs hover:bg-rose-700'
                : 'bg-[#0F766E] text-white shadow-xs hover:bg-[#115E59]'
            }`}
          >
            {isPlayingAll ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Durdur</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>Diyalogu Baştan Dinle</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Role Legend Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50/80 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
              A
            </span>
            <span className="font-semibold text-slate-700">1. Konuşmacı: {firstSpeaker}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
              B
            </span>
            <span className="font-semibold text-slate-700">
              2. Konuşmacı: {lines.find((l) => l.speaker !== firstSpeaker)?.speaker || 'B'}
            </span>
          </div>
        </div>

        <span className="text-[11px] text-slate-500">
          💡 Cümlenin yanındaki <span className="font-bold text-[#0F766E]">Çeviri</span> butonuna basarak Türkçe anlamını görebilirsiniz.
        </span>
      </div>

      {/* Speech Bubbles Stream */}
      <div className="mt-6 space-y-4">
        {lines.map((line, idx) => {
          const isA = line.speaker === firstSpeaker;
          const isOpen = Boolean(openTranslations[idx]);
          const isSpeaking = activeSpeakingIdx === idx;

          return (
            <div
              key={idx}
              className={`flex items-start gap-3 transition-all ${
                isA ? 'justify-start' : 'justify-end flex-row-reverse'
              }`}
            >
              {/* Speaker Avatar */}
              <div
                className={`flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-2xl text-xs font-bold text-white shadow-xs ring-2 sm:h-11 sm:w-11 ${
                  isA
                    ? 'bg-gradient-to-br from-teal-500 to-emerald-600 ring-teal-200'
                    : 'bg-gradient-to-br from-indigo-500 to-sky-600 ring-indigo-200'
                }`}
              >
                {isA ? 'A' : 'B'}
              </div>

              {/* Chat Speech Bubble */}
              <div
                className={`group max-w-[85%] rounded-3xl border p-4 shadow-2xs transition-all duration-150 sm:max-w-xl sm:p-5 ${
                  isSpeaking
                    ? 'ring-2 ring-amber-400 bg-amber-50/70 border-amber-300'
                    : isA
                    ? 'rounded-tl-xs border-teal-200/90 bg-teal-50/70'
                    : 'rounded-tr-xs border-indigo-200/90 bg-indigo-50/70'
                }`}
              >
                {/* Bubble Header: Speaker Name + Action Buttons */}
                <div className="flex items-center justify-between gap-3 border-b border-black/5 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-bold tracking-wide uppercase ${
                        isA ? 'text-teal-900' : 'text-indigo-900'
                      }`}
                    >
                      {line.speaker}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-bold ${
                        isA
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {isA ? 'A Kişisi' : 'B Kişisi'}
                    </span>
                  </div>

                  {/* Actions: Audio Pronounce & Translation Toggle */}
                  <div className="flex items-center gap-1">
                    {/* Audio pronounce button */}
                    <button
                      type="button"
                      onClick={() => handleSpeakLine(idx, line.en)}
                      aria-label="Cümleyi seslendir"
                      title="Cümleyi sesli dinle"
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-amber-200 text-amber-950 ring-1 ring-amber-400'
                          : 'text-slate-500 hover:bg-white hover:text-[#0F766E]'
                      }`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>

                    {/* Translation Toggle Button (Required) */}
                    <button
                      type="button"
                      onClick={() => toggleTranslation(idx)}
                      aria-label={isOpen ? 'Çeviriyi gizle' : 'Türkçe çeviriyi göster'}
                      title={isOpen ? 'Türkçe çeviriyi kapat' : 'Türkçe çeviriyi göster'}
                      className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-bold transition-all cursor-pointer ${
                        isOpen
                          ? 'bg-[#0F766E] text-white shadow-xs'
                          : 'border border-slate-200/90 bg-white/80 text-slate-700 hover:border-teal-300 hover:bg-white hover:text-[#0F766E]'
                      }`}
                    >
                      <Languages className="h-3.5 w-3.5" />
                      <span>{isOpen ? 'Gizle' : 'Çeviri'}</span>
                    </button>
                  </div>
                </div>

                {/* English Sentence */}
                <div className="mt-2.5 text-sm sm:text-base font-semibold leading-relaxed text-slate-900">
                  {line.en}
                </div>

                {/* Turkish Translation (Revealed on click) */}
                {isOpen && (
                  <div className="animate-fade-up mt-3 rounded-xl border border-teal-200/80 bg-white/90 p-3 text-xs sm:text-sm font-medium text-slate-800 shadow-2xs">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
                      <span className="rounded bg-teal-100 px-1 text-[10px] font-black text-teal-800">
                        TR
                      </span>
                      <span>Türkçe Çeviri:</span>
                    </div>
                    <div className="mt-1 text-slate-700 leading-relaxed">{line.tr}</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
