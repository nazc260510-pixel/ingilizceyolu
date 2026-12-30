import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Languages,
  Loader2,
  RotateCcw,
  Sparkles,
  Square,
  Star,
  Turtle,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { BookCoverTone, Storybook } from '@/src/types/storybook';
import { StoryBookCover } from '@/src/components/stories/StoryBookCover';
import {
  LISTENING_NORMAL_RATE,
  LISTENING_SLOW_RATE,
  setActivePlaybackRate,
  speakEnglish,
  stopSpeaking,
} from '@/src/utils/audio';
import { playPageTurn, playTone, preloadPageFlipAudio } from '@/src/utils/soundFx';
import { GlossaryDefinitionBox, InteractiveGlossaryText } from '@/src/components/InteractiveGlossaryText';
import { buildStoryGlossary, type GlossaryEntry } from '@/src/utils/glossary';

interface StorybookReaderProps {
  book: Storybook;
  alreadyCompleted: boolean;
  onBackToShelf: () => void;
  onCompleteBook: (bookId: string, correctCount: number) => void;
  onCelebrate: () => void;
}

const COVER_FRAME_MAP: Record<BookCoverTone, string> = {
  emerald: 'from-emerald-800 to-teal-900 border-emerald-700',
  sky: 'from-sky-800 to-blue-900 border-sky-700',
  amber: 'from-amber-700 to-orange-900 border-amber-600',
  rose: 'from-rose-800 to-pink-900 border-rose-700',
  indigo: 'from-indigo-800 to-slate-900 border-indigo-700',
  teal: 'from-teal-800 to-emerald-900 border-teal-700',
  orange: 'from-orange-800 to-amber-900 border-orange-700',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function StorybookReader({
  book,
  alreadyCompleted,
  onBackToShelf,
  onCompleteBook,
  onCelebrate,
}: StorybookReaderProps) {
  // 0..3 = story pages 1..4, 4 = Mini Dictionary, 5 = Reading Comprehension Quiz
  const totalSpreads = book.pages.length + 2;
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [lastTurnDir, setLastTurnDir] = useState<'next' | 'prev'>('next');
  const [showTranslation, setShowTranslation] = useState(false);
  const flipTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Exact same shared TTS player state machine as 5. Dinleme (ListeningModule)
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1.0>(LISTENING_NORMAL_RATE);
  const [activeSource, setActiveSource] = useState<'page' | 'sentence' | 'word' | null>(null);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [playingWordKey, setPlayingWordKey] = useState<string | null>(null);
  const [activeGlossaryWord, setActiveGlossaryWord] = useState<GlossaryEntry | null>(null);

  // Comprehension quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const celebratedRef = useRef(false);

  const storyGlossary = useMemo(() => buildStoryGlossary(book), [book]);

  const isStoryPage = spreadIndex < book.pages.length;
  const isDictionaryPage = spreadIndex === book.pages.length;
  const isQuizPage = spreadIndex === book.pages.length + 1;
  const currentStoryPage = isStoryPage ? book.pages[spreadIndex] : null;

  // Precompute cumulative character proportions per sentence for synced live highlight
  const sentenceThresholds = useMemo(() => {
    if (!currentStoryPage) return [];
    const weights = currentStoryPage.sentences.map((s) => Math.max(8, s.length + 10));
    const total = weights.reduce((acc, w) => acc + w, 0);
    let running = 0;
    return weights.map((w) => {
      running += w;
      return running / total;
    });
  }, [currentStoryPage]);

  const resetAudioUi = useCallback(() => {
    setIsLoadingAudio(false);
    setIsPlayingAudio(false);
    setActiveSource(null);
    setActiveSentenceIdx(null);
    setPlayingWordKey(null);
  }, []);

  useEffect(() => {
    setActiveGlossaryWord(null);
  }, [book.id]);

  useEffect(() => {
    preloadPageFlipAudio();
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      stopSpeaking();
    };
  }, []);

  const goToSpread = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= totalSpreads || targetIdx === spreadIndex) return;
      stopSpeaking();
      resetAudioUi();
      setShowTranslation(false);
      setActiveGlossaryWord(null);

      const dir = targetIdx > spreadIndex ? 'next' : 'prev';
      setLastTurnDir(dir);
      setFlipDirection(dir);
      playPageTurn();
      setSpreadIndex(targetIdx);

      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      flipTimerRef.current = window.setTimeout(() => {
        setFlipDirection(null);
      }, 640);
    },
    [resetAudioUi, spreadIndex, totalSpreads]
  );

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goToSpread(spreadIndex + 1);
      } else {
        goToSpread(spreadIndex - 1);
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToSpread(spreadIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToSpread(spreadIndex - 1);
      } else if (e.key === 'Escape') {
        stopSpeaking();
        onBackToShelf();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToSpread, onBackToShelf, spreadIndex]);

  const handleSpeedSelect = (rate: 0.75 | 1.0) => {
    setPlaybackRate(rate);
    setActivePlaybackRate(rate);
  };

  const handlePlay = (
    rate: 0.75 | 1.0,
    text: string,
    source: 'page' | 'sentence' | 'word',
    sentenceIdx: number | null = null,
    wordKey: string | null = null
  ) => {
    setPlaybackRate(rate);
    setActiveSource(source);
    setPlayingWordKey(wordKey);
    speakEnglish(
      text,
      rate,
      () => {
        setIsLoadingAudio(false);
        setIsPlayingAudio(true);
        if (source === 'page') {
          setActiveSentenceIdx(0);
        } else if (source === 'sentence') {
          setActiveSentenceIdx(sentenceIdx);
        }
      },
      () => {
        resetAudioUi();
      },
      {
        grade: book.grade,
        onLoadingChange: (loading) => {
          setIsLoadingAudio(loading);
          if (loading) {
            setIsPlayingAudio(false);
            setActiveSentenceIdx(source === 'sentence' ? sentenceIdx : null);
          }
        },
        onTimeUpdate:
          source === 'page'
            ? (currentTime, duration) => {
                if (!duration || sentenceThresholds.length === 0) return;
                const ratio = Math.min(0.999, Math.max(0, currentTime / duration));
                const foundIdx = sentenceThresholds.findIndex((t) => ratio <= t);
                setActiveSentenceIdx(foundIdx === -1 ? sentenceThresholds.length - 1 : foundIdx);
              }
            : undefined,
      }
    );
  };

  const handlePlayPage = () => {
    if (!currentStoryPage) return;
    handlePlay(playbackRate, currentStoryPage.sentences.join(' '), 'page');
  };

  const handlePlaySingleSentence = (sentence: string, idx: number) => {
    handlePlay(playbackRate, sentence, 'sentence', idx);
  };

  const handlePlayWord = (word: string) => {
    handlePlay(playbackRate, word, 'word', null, word);
  };

  const handleStopAudio = () => {
    stopSpeaking();
    resetAudioUi();
  };

  const handlePickQuizOption = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (quizAnswers[questionId] !== undefined) return;
    const nextAnswers = { ...quizAnswers, [questionId]: optionIdx };
    setQuizAnswers(nextAnswers);
    playTone(optionIdx === correctIdx ? 'correct' : 'wrong');

    const answeredAll = book.questions.every((q) => nextAnswers[q.id] !== undefined);
    if (answeredAll && !celebratedRef.current) {
      celebratedRef.current = true;
      const correctCount = book.questions.filter(
        (q) => nextAnswers[q.id] === q.correctIndex
      ).length;
      window.setTimeout(() => {
        playTone('complete');
        onCelebrate();
        onCompleteBook(book.id, correctCount);
      }, 280);
    }
  };

  const handleRestartBook = () => {
    celebratedRef.current = false;
    setQuizAnswers({});
    goToSpread(0);
  };

  const allQuizAnswered = book.questions.every((q) => quizAnswers[q.id] !== undefined);
  const quizCorrectCount = book.questions.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-7">
      {/* Top Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBackToShelf();
            }}
            className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kitaplığa Dön</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>{book.readingLevelLabel}</span>
              <span className="text-slate-300">·</span>
              <span className="truncate text-slate-500">{book.unitThemeTr}</span>
            </div>
            <h1 className="truncate font-display text-lg font-bold text-slate-900 sm:text-xl">
              {book.title}{' '}
              <span className="text-sm font-medium text-slate-500">({book.titleTr})</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {alreadyCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Okundu
            </span>
          )}
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 tabular-nums">
            Sayfa {spreadIndex + 1} / {totalSpreads}
          </span>
        </div>
      </div>

      {/* Realistic 3D Open-Book Stage */}
      <div
        className="book-stage relative touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={`relative rounded-[26px] border-2 bg-gradient-to-br p-2 sm:p-3.5 shadow-xl ${COVER_FRAME_MAP[book.coverTone]}`}
        >
          {/* Open Spread Container */}
          <div className="book-spread-shadow relative grid overflow-hidden rounded-[18px] bg-[#FFFDF7] lg:grid-cols-2">
            {/* Subtle paper stack edge hints */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-0 w-1.5 bg-gradient-to-r from-amber-900/15 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 right-0 w-1.5 bg-gradient-to-l from-amber-900/15 to-transparent"
            />

            {/* Center spine crease on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-amber-900/15 lg:block z-10"
            />

            {/* Animated 3D Page-Flip Sheet Overlay (works on desktop & mobile) */}
            {flipDirection && (
              <>
                <div
                  key={`shadow-${spreadIndex}-${flipDirection}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-slate-900/20 via-slate-900/10 to-slate-900/20 animate-book-flip-shadow"
                />
                <div
                  key={`flip-${spreadIndex}-${flipDirection}`}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 z-30 w-full border border-amber-900/15 lg:w-1/2 ${
                    flipDirection === 'next'
                      ? 'book-flip-sheet-next right-0 rounded-r-[18px] animate-book-flip-next'
                      : 'book-flip-sheet-prev left-0 rounded-l-[18px] animate-book-flip-prev'
                  }`}
                >
                  <div
                    className={`absolute inset-y-0 w-8 ${
                      flipDirection === 'next'
                        ? 'left-0 bg-gradient-to-r from-amber-900/12 to-transparent'
                        : 'right-0 bg-gradient-to-l from-amber-900/12 to-transparent'
                    }`}
                  />
                </div>
              </>
            )}

            {/* ============================================================
                STORY PAGES 1..4
               ============================================================ */}
            {isStoryPage && currentStoryPage && (
              <>
                {/* Left Book Page: Modern Digital Cover Design */}
                <div
                  key={`left-${spreadIndex}`}
                  className={`${
                    lastTurnDir === 'prev' ? 'animate-page-reveal-prev' : 'animate-page-reveal'
                  } book-spine-left relative flex flex-col justify-between border-b border-amber-900/10 bg-[#FCF8EE] p-4 sm:p-6 lg:min-h-[460px] lg:border-b-0`}
                >
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold text-amber-900/60">
                    <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span className="truncate">{book.title} ({book.titleTr})</span>
                    </span>
                    <span className="shrink-0 tabular-nums">Hikaye {currentStoryPage.pageNumber} / {book.pages.length}</span>
                  </div>

                  <div className="relative my-auto">
                    <StoryBookCover
                      bookTitle={book.title}
                      bookTitleTr={book.titleTr}
                      unitThemeTr={book.unitThemeTr}
                      coverTone={book.coverTone}
                      pageNumber={currentStoryPage.pageNumber}
                      totalPages={book.pages.length}
                      isCover={false}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>Cümlelere dokunarak tek tek de dinleyebilirsin.</span>
                    {spreadIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => goToSpread(spreadIndex - 1)}
                        aria-label="Önceki sayfa köşesi"
                        title="Önceki Sayfa"
                        className="group relative hidden h-9 w-9 items-end justify-start overflow-hidden rounded-bl-lg border border-amber-900/15 bg-amber-100/70 transition-transform hover:scale-105 cursor-pointer lg:inline-flex"
                      >
                        <span className="h-4 w-4 bg-gradient-to-tr from-amber-300/80 to-white shadow-xs transition-all group-hover:h-5 group-hover:w-5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Book Page: Audio Narration + Sentences */}
                <div
                  key={`right-${spreadIndex}`}
                  className={`${
                    lastTurnDir === 'prev' ? 'animate-page-reveal-prev' : 'animate-page-reveal'
                  } book-spine-right relative flex flex-col justify-between bg-[#FFFDF7] p-4 sm:p-6 lg:min-h-[460px]`}
                >
                  <div>
                    {/* Shared TTS Player Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 pb-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={isLoadingAudio && activeSource === 'page'}
                          onClick={handlePlayPage}
                          className="btn-tactile inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-75 whitespace-nowrap cursor-pointer sm:text-sm"
                        >
                          {isLoadingAudio && activeSource === 'page' ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Ses hazırlanıyor...
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-4 w-4" />
                              {isPlayingAudio && activeSource === 'page'
                                ? 'Sayfayı Tekrar Oku'
                                : 'Sayfayı Dinle'}
                            </>
                          )}
                        </button>

                        <div
                          className="inline-flex items-center rounded-xl border border-amber-900/15 bg-amber-50/80 p-1"
                          role="group"
                          aria-label="Ses hızı"
                        >
                          <button
                            type="button"
                            onClick={() => handleSpeedSelect(LISTENING_SLOW_RATE)}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                              playbackRate === LISTENING_SLOW_RATE
                                ? 'bg-white text-emerald-700 shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                            title="Yavaş ve tane tane (0.75x)"
                          >
                            <Turtle className="h-3.5 w-3.5" />
                            0.75x
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeedSelect(LISTENING_NORMAL_RATE)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                              playbackRate === LISTENING_NORMAL_RATE
                                ? 'bg-white text-emerald-700 shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                            title="Normal okuma hızı (1.0x)"
                          >
                            1.0x
                          </button>
                        </div>

                        {(isPlayingAudio || isLoadingAudio) && (
                          <button
                            type="button"
                            onClick={handleStopAudio}
                            className="btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            <Square className="h-3 w-3 fill-current" />
                            Durdur
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Story Paragraphs with Smooth Active Sentence Highlight & Interactive Vocabulary */}
                    <div className="mt-5 space-y-3">
                      {currentStoryPage.sentences.map((sentence, idx) => {
                        const isActive = activeSentenceIdx === idx;
                        return (
                          <div
                            key={`${currentStoryPage.pageNumber}-s-${idx}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => handlePlaySingleSentence(sentence, idx)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handlePlaySingleSentence(sentence, idx);
                              }
                            }}
                            className={`group flex w-full items-start gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                              isActive
                                ? 'bg-emerald-100/90 text-slate-950 ring-1 ring-emerald-400/70 shadow-xs'
                                : 'hover:bg-amber-100/50 text-slate-800'
                            }`}
                          >
                            <Volume2
                              className={`mt-1 h-4 w-4 shrink-0 transition-opacity ${
                                isActive
                                  ? 'text-emerald-700 opacity-100'
                                  : 'text-slate-400 opacity-0 group-hover:opacity-100'
                              }`}
                            />
                            <span
                              className={`font-display leading-relaxed ${
                                book.grade <= 4
                                  ? 'text-base sm:text-lg font-medium'
                                  : 'text-[15px] sm:text-[17px] font-medium'
                              }`}
                            >
                              <InteractiveGlossaryText
                                text={sentence}
                                entries={storyGlossary}
                                activeWord={activeGlossaryWord}
                                onSelectWord={(entry) =>
                                  setActiveGlossaryWord((prev) =>
                                    prev?.word.toLowerCase() === entry.word.toLowerCase() ? null : entry
                                  )
                                }
                              />
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <GlossaryDefinitionBox
                      entry={activeGlossaryWord}
                      grade={book.grade}
                      onClear={() => setActiveGlossaryWord(null)}
                      emptyText="Vurgulu kelimelere dokunarak Türkçe anlamını ve telaffuzunu gör."
                      className="mt-4"
                    />

                    {/* Turkish Translation Toggle & Smooth Drawer Box */}
                    {currentStoryPage.translationTr && (
                      <div className="mt-5 border-t border-amber-900/10 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowTranslation((prev) => !prev)}
                          aria-expanded={showTranslation}
                          aria-controls={`story-translation-${book.id}-${currentStoryPage.pageNumber}`}
                          className={`btn-tactile inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                            showTranslation
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                              : 'border-amber-200 bg-amber-50/90 text-amber-900 hover:bg-amber-100'
                          }`}
                        >
                          <Languages className="h-4 w-4 shrink-0" />
                          <span>
                            {showTranslation
                              ? 'Türkçe Çeviriyi Gizle'
                              : 'Türkçe Çeviriyi Göster'}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                              showTranslation ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {showTranslation && (
                          <div
                            id={`story-translation-${book.id}-${currentStoryPage.pageNumber}`}
                            role="region"
                            aria-label="Türkçe çeviri"
                            className="animate-fade-up mt-3 rounded-2xl border border-amber-200/85 bg-[#FFF8E8] px-4 py-3.5 text-sm leading-relaxed text-slate-800 shadow-2xs"
                          >
                            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                              Türkçe Çeviri
                            </div>
                            <p className={book.grade <= 4 ? 'text-[15px] leading-relaxed' : 'text-sm leading-relaxed'}>
                              {currentStoryPage.translationTr}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Page Footer & Right Folded Corner */}
                  <div className="mt-6 flex items-center justify-between border-t border-amber-900/10 pt-3 text-xs text-slate-500">
                    <span className="tabular-nums font-semibold">
                      Sayfa {currentStoryPage.pageNumber} / {book.pages.length}
                    </span>

                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIndex + 1)}
                      aria-label="Sonraki sayfa köşesi"
                      title="Sonraki Sayfa"
                      className="group inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <span>{spreadIndex === book.pages.length - 1 ? 'Önemli Kelimeler →' : 'Sayfayı Çevir'}</span>
                      <span className="relative hidden h-8 w-8 items-end justify-end overflow-hidden rounded-br-lg border border-amber-900/15 bg-amber-100/70 transition-transform group-hover:scale-105 lg:inline-flex">
                        <span className="h-4 w-4 bg-gradient-to-tl from-amber-300/80 to-white shadow-xs transition-all group-hover:h-5 group-hover:w-5" />
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ============================================================
                PENULTIMATE PAGE: ÖNEMLİ KELİMELER (MINI DICTIONARY)
               ============================================================ */}
            {isDictionaryPage && (
              <>
                <div className="animate-page-reveal book-spine-left flex flex-col justify-between border-b border-amber-900/10 bg-[#FCF8EE] p-5 sm:p-7 lg:min-h-[460px] lg:border-b-0">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                      Sondan Bir Önceki Sayfa · Kelime Hazinesi
                    </div>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Önemli Kelimeler <span className="text-base font-semibold text-slate-500">/ Mini Dictionary</span>
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Hikayede geçen 6 anahtar kelimeyi sesli dinle, telaffuzlarını pekiştir ve ardından son sayfadaki soruları çöz.
                    </p>

                    <div className="mt-5 space-y-3">
                      {book.miniDictionary.slice(0, 3).map((item) => {
                        const playing = playingWordKey === item.en;
                        return (
                          <div
                            key={item.en}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-900/10 bg-white p-3.5 shadow-2xs"
                          >
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2">
                                <span className="font-display text-base font-bold text-slate-900">
                                  {item.en}
                                </span>
                                <span className="text-[11px] font-medium text-slate-400">
                                  ({item.pos})
                                </span>
                              </div>
                              <div className="mt-0.5 text-sm font-semibold text-emerald-700">
                                {item.tr}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handlePlayWord(item.en)}
                              aria-label={`${item.en} kelimesini dinle`}
                              className={`btn-tactile inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                                playing
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="animate-page-reveal book-spine-right flex flex-col justify-between bg-[#FFFDF7] p-5 sm:p-7 lg:min-h-[460px]">
                  <div>
                    <div className="mb-4 hidden items-center justify-between text-xs font-semibold text-slate-500 lg:flex">
                      <span>Mini Sözlük · 6 Anahtar Kelime</span>
                      <span>Sayfa {spreadIndex + 1} / {totalSpreads}</span>
                    </div>

                    <div className="space-y-3">
                      {book.miniDictionary.slice(3, 6).map((item) => {
                        const playing = playingWordKey === item.en;
                        return (
                          <div
                            key={item.en}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-900/10 bg-white p-3.5 shadow-2xs"
                          >
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2">
                                <span className="font-display text-base font-bold text-slate-900">
                                  {item.en}
                                </span>
                                <span className="text-[11px] font-medium text-slate-400">
                                  ({item.pos})
                                </span>
                              </div>
                              <div className="mt-0.5 text-sm font-semibold text-emerald-700">
                                {item.tr}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handlePlayWord(item.en)}
                              aria-label={`${item.en} kelimesini dinle`}
                              className={`btn-tactile inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                                playing
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-amber-900/10 pt-3">
                    <span className="text-xs font-medium text-slate-500">
                      Hazırsan hikaye sorularına geçebilirsin!
                    </span>
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIndex + 1)}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                    >
                      <span>Hikaye Sorularına Geç</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ============================================================
                FINAL PAGE: HİKAYE SORULARI (READING COMPREHENSION)
               ============================================================ */}
            {isQuizPage && (
              <>
                <div className="animate-page-reveal book-spine-left flex flex-col justify-between border-b border-amber-900/10 bg-[#FCF8EE] p-5 sm:p-6 lg:min-h-[460px] lg:border-b-0">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                      Reading Comprehension · Bölüm Sonu
                    </div>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Hikaye Soruları <span className="text-base font-semibold text-slate-500">/ Comprehension Quiz</span>
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      Hikayeyi ne kadar iyi anladığını test et. Şıkka tıkladığında doğru/yanlış sonucu ve Türkçe açıklaması anında görünür.
                    </p>

                    <div className="mt-4 space-y-4">
                      {book.questions.slice(0, 2).map((q, qIdx) => {
                        const picked = quizAnswers[q.id];
                        const answered = picked !== undefined;
                        const isRight = picked === q.correctIndex;
                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-amber-900/10 bg-white p-4 shadow-2xs"
                          >
                            <div className="text-sm font-bold text-slate-900">
                              {qIdx + 1}. {q.question}
                            </div>
                            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                              {q.options.map((opt, optIdx) => {
                                const chosen = picked === optIdx;
                                const rightOpt = optIdx === q.correctIndex;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={answered}
                                    onClick={() => handlePickQuizOption(q.id, optIdx, q.correctIndex)}
                                    className={`flex items-start gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                                      answered && rightOpt
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                        : answered && chosen && !rightOpt
                                        ? 'border-rose-400 bg-rose-50 text-rose-900'
                                        : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/40'
                                    }`}
                                  >
                                    <span className="font-bold text-slate-500">
                                      {OPTION_LETTERS[optIdx]})
                                    </span>
                                    <span className="flex-1">{opt}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {answered && (
                              <div
                                className={`animate-fade-up mt-2.5 flex items-start gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium ${
                                  isRight
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'bg-rose-50 text-rose-800'
                                }`}
                              >
                                {isRight ? (
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                ) : (
                                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                )}
                                <span>{q.explanationTr}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="animate-page-reveal book-spine-right flex flex-col justify-between bg-[#FFFDF7] p-5 sm:p-6 lg:min-h-[460px]">
                  <div className="space-y-4">
                    {book.questions.slice(2, 4).map((q, offset) => {
                      const qIdx = offset + 2;
                      const picked = quizAnswers[q.id];
                      const answered = picked !== undefined;
                      const isRight = picked === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="rounded-2xl border border-amber-900/10 bg-white p-4 shadow-2xs"
                        >
                          <div className="text-sm font-bold text-slate-900">
                            {qIdx + 1}. {q.question}
                          </div>
                          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                            {q.options.map((opt, optIdx) => {
                              const chosen = picked === optIdx;
                              const rightOpt = optIdx === q.correctIndex;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  disabled={answered}
                                  onClick={() => handlePickQuizOption(q.id, optIdx, q.correctIndex)}
                                  className={`flex items-start gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                                    answered && rightOpt
                                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                      : answered && chosen && !rightOpt
                                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/40'
                                  }`}
                                >
                                  <span className="font-bold text-slate-500">
                                    {OPTION_LETTERS[optIdx]})
                                  </span>
                                  <span className="flex-1">{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div
                              className={`animate-fade-up mt-2.5 flex items-start gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium ${
                                isRight
                                  ? 'bg-emerald-50 text-emerald-800'
                                  : 'bg-rose-50 text-rose-800'
                              }`}
                            >
                              {isRight ? (
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              ) : (
                                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              )}
                              <span>{q.explanationTr}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Celebratory Completion Card */}
                  {allQuizAnswered ? (
                    <div className="animate-pop mt-5 rounded-2xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                            <Sparkles className="h-6 w-6" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1 text-amber-500">
                              {[1, 2, 3].map((starIdx) => (
                                <Star
                                  key={starIdx}
                                  className={`h-4 w-4 ${
                                    starIdx <= Math.max(1, Math.ceil((quizCorrectCount / 4) * 3))
                                      ? 'fill-amber-400 text-amber-500 animate-star-pop'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                              <span className="ml-1.5 text-xs font-bold text-emerald-700 tabular-nums">
                                {quizCorrectCount} / {book.questions.length} Doğru
                              </span>
                            </div>
                            <div className="mt-0.5 font-display text-base font-bold text-slate-900">
                              Tebrikler! Hikayeyi başarıyla tamamladın!
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleRestartBook}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Baştan Oku
                          </button>
                          <button
                            type="button"
                            onClick={onBackToShelf}
                            className="btn-tactile inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            Kitaplığa Dön
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-medium text-amber-900 tabular-nums">
                      İlerleme: {Object.keys(quizAnswers).length} / {book.questions.length} soru yanıtlandı.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Book Navigation Controls & Page Indicator */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs">
        <button
          type="button"
          disabled={spreadIndex === 0}
          onClick={() => goToSpread(spreadIndex - 1)}
          className="btn-tactile inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap sm:text-sm"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Önceki Sayfa</span>
        </button>

        {/* Quick Spread Pills & Page Label */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {Array.from({ length: totalSpreads }).map((_, idx) => {
              const label =
                idx < book.pages.length
                  ? `${idx + 1}`
                  : idx === book.pages.length
                  ? 'Sözlük'
                  : 'Sorular';
              const active = idx === spreadIndex;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => goToSpread(idx)}
                  className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-bold transition-colors tabular-nums cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] font-semibold text-slate-500 tabular-nums">
            {isStoryPage
              ? `Sayfa ${spreadIndex + 1} / ${book.pages.length} · Kitap Sayfası ${spreadIndex + 1} / ${totalSpreads}`
              : isDictionaryPage
              ? `Önemli Kelimeler (Mini Sözlük) · Sayfa ${spreadIndex + 1} / ${totalSpreads}`
              : `Hikaye Soruları · Sayfa ${spreadIndex + 1} / ${totalSpreads}`}
          </div>
        </div>

        <button
          type="button"
          disabled={spreadIndex === totalSpreads - 1}
          onClick={() => goToSpread(spreadIndex + 1)}
          className="btn-tactile inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap sm:text-sm"
        >
          <span>Sonraki Sayfa</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
