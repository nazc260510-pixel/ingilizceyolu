import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  MessageCircle,
  PenTool,
  RotateCcw,
  Search,
  Square,
  Volume2,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import { GRADES_META } from '@/src/data/curriculumMeta';
import { WORKSHOP_GRADES, getWorkshopUnitsByGrade } from '@/src/data/workshopData';
import type { GradeLevel } from '@/src/types/curriculum';
import type { WorkshopTabId, WorkshopUnitContent } from '@/src/types/workshop';
import {
  LISTENING_NORMAL_RATE,
  LISTENING_SLOW_RATE,
  setActivePlaybackRate,
  speakEnglish,
  stopSpeaking,
} from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GlossaryDefinitionBox, InteractiveGlossaryText } from '@/src/components/InteractiveGlossaryText';
import { buildWorkshopGlossary, type GlossaryEntry } from '@/src/utils/glossary';

interface PracticeWorkshopViewProps {
  onCelebrate: () => void;
  onAwardXp?: (xp: number, title: string) => void;
}

const WORKSHOP_TABS: {
  id: WorkshopTabId;
  label: string;
  shortLabel: string;
  icon: typeof BookOpenCheck;
}[] = [
  { id: 'vocabulary', label: 'Kelimeler', shortLabel: 'Kelimeler', icon: BookOpenCheck },
  { id: 'listening', label: 'Dinleme', shortLabel: 'Dinleme', icon: Headphones },
  { id: 'reading', label: 'Okuma', shortLabel: 'Okuma', icon: Eye },
  { id: 'writing', label: 'Yazma', shortLabel: 'Yazma', icon: PenTool },
  { id: 'grammar', label: 'Dilbilgisi', shortLabel: 'Dilbilgisi', icon: Wrench },
  { id: 'speaking', label: 'Konuşma', shortLabel: 'Konuşma', icon: MessageCircle },
];

function normalizeSentence(value: string): string {
  return value
    .toLowerCase()
    .replace(/[.,!?'"’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function PracticeWorkshopView({
  onCelebrate,
  onAwardXp,
}: PracticeWorkshopViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(2);
  const [selectedUnitNumber, setSelectedUnitNumber] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<WorkshopTabId>('vocabulary');

  // Shared audio state using Listening's exact TTS engine
  const [playbackRate, setPlaybackRate] = useState<number>(LISTENING_NORMAL_RATE);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  // Per-tab interactive states (keyed by unitId + questionId)
  const [vocabFilter, setVocabFilter] = useState('');
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [openListeningScripts, setOpenListeningScripts] = useState<Record<string, boolean>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, boolean>>({});
  const [showReadingTr, setShowReadingTr] = useState(false);
  const [writingSelectedIndices, setWritingSelectedIndices] = useState<Record<string, number[]>>({});
  const [writingChecked, setWritingChecked] = useState<Record<string, boolean>>({});
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, string>>({});
  const [speakingAnswers, setSpeakingAnswers] = useState<Record<string, number>>({});
  const [activeGlossaryWord, setActiveGlossaryWord] = useState<GlossaryEntry | null>(null);

  // Track awarded tab completions so XP triggers at most once per unit+tab per session
  const awardedKeysRef = useRef<Set<string>>(new Set());

  const gradeUnits = useMemo(
    () => getWorkshopUnitsByGrade(selectedGrade),
    [selectedGrade]
  );

  const activeUnit: WorkshopUnitContent | undefined = useMemo(
    () =>
      gradeUnits.find((u) => u.unitNumber === selectedUnitNumber) ||
      gradeUnits[0],
    [gradeUnits, selectedUnitNumber]
  );

  const gradeMeta = useMemo(
    () => GRADES_META.find((g) => g.grade === selectedGrade),
    [selectedGrade]
  );

  const workshopGlossary = useMemo(
    () =>
      activeUnit
        ? buildWorkshopGlossary(activeUnit.unitId, selectedGrade, activeUnit.vocabulary)
        : [],
    [activeUnit, selectedGrade]
  );

  // Cleanup active speech on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handlePlayAudio = (key: string, text: string) => {
    if (speakingKey === key) {
      stopSpeaking();
      setSpeakingKey(null);
      setLoadingKey(null);
      return;
    }

    speakEnglish(
      text,
      playbackRate,
      () => {
        setSpeakingKey(key);
        setLoadingKey(null);
      },
      () => {
        setSpeakingKey((prev) => (prev === key ? null : prev));
        setLoadingKey((prev) => (prev === key ? null : prev));
      },
      {
        grade: selectedGrade,
        onLoadingChange: (isLoading) => {
          setLoadingKey(isLoading ? key : null);
        },
      }
    );
  };

  const handleChangeSpeed = (nextRate: number) => {
    setPlaybackRate(nextRate);
    setActivePlaybackRate(nextRate);
  };

  const handleSelectGrade = (grade: GradeLevel) => {
    stopSpeaking();
    setSpeakingKey(null);
    setLoadingKey(null);
    setSelectedGrade(grade);
    setSelectedUnitNumber(1);
    setActiveTab('vocabulary');
    setVocabFilter('');
    setShowReadingTr(false);
    setActiveGlossaryWord(null);
  };

  const handleSelectUnit = (unitNumber: number) => {
    stopSpeaking();
    setSpeakingKey(null);
    setLoadingKey(null);
    setSelectedUnitNumber(unitNumber);
    setVocabFilter('');
    setShowReadingTr(false);
    setActiveGlossaryWord(null);
  };

  const handleSwitchTab = (tabId: WorkshopTabId) => {
    stopSpeaking();
    setSpeakingKey(null);
    setLoadingKey(null);
    setActiveTab(tabId);
    setActiveGlossaryWord(null);
  };

  const tryAwardTabCompletion = (
    unit: WorkshopUnitContent,
    tab: WorkshopTabId,
    allAnswered: boolean,
    isPerfect: boolean,
    labelTr: string
  ) => {
    if (!allAnswered) return;
    const awardKey = `${unit.unitId}:${tab}`;
    if (awardedKeysRef.current.has(awardKey)) return;
    awardedKeysRef.current.add(awardKey);
    if (isPerfect) {
      onCelebrate();
    }
    onAwardXp?.(isPerfect ? 20 : 12, `${unit.grade}. Sınıf Ünite ${unit.unitNumber} · ${labelTr}`);
  };

  const filteredVocabulary = useMemo(() => {
    if (!activeUnit) return [];
    const q = vocabFilter.trim().toLowerCase();
    if (!q) return activeUnit.vocabulary;
    return activeUnit.vocabulary.filter(
      (item) =>
        item.en.toLowerCase().includes(q) ||
        item.tr.toLowerCase().includes(q) ||
        item.exampleEn.toLowerCase().includes(q)
    );
  }, [activeUnit, vocabFilter]);

  const handleAnswerListening = (itemId: string, optionIndex: number) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    if (listeningAnswers[qKey] !== undefined) return;

    const item = activeUnit.listening.find((x) => x.id === itemId);
    if (!item) return;

    const isCorrect = optionIndex === item.correctIndex;
    playTone(isCorrect ? 'correct' : 'wrong');

    const nextAnswers = { ...listeningAnswers, [qKey]: optionIndex };
    setListeningAnswers(nextAnswers);

    const allDone = activeUnit.listening.every(
      (q) => nextAnswers[`${activeUnit.unitId}:${q.id}`] !== undefined
    );
    const allCorrect =
      allDone &&
      activeUnit.listening.every(
        (q) => nextAnswers[`${activeUnit.unitId}:${q.id}`] === q.correctIndex
      );
    tryAwardTabCompletion(activeUnit, 'listening', allDone, allCorrect, 'Dinleme Pratiği');
  };

  const handleAnswerReading = (questionId: string, pickedTrue: boolean) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${questionId}`;
    if (readingAnswers[qKey] !== undefined) return;

    const q = activeUnit.reading.questions.find((x) => x.id === questionId);
    if (!q) return;

    const isCorrect = pickedTrue === q.isTrue;
    playTone(isCorrect ? 'correct' : 'wrong');

    const nextAnswers = { ...readingAnswers, [qKey]: pickedTrue };
    setReadingAnswers(nextAnswers);

    const allDone = activeUnit.reading.questions.every(
      (item) => nextAnswers[`${activeUnit.unitId}:${item.id}`] !== undefined
    );
    const allCorrect =
      allDone &&
      activeUnit.reading.questions.every(
        (item) => nextAnswers[`${activeUnit.unitId}:${item.id}`] === item.isTrue
      );
    tryAwardTabCompletion(activeUnit, 'reading', allDone, allCorrect, 'Okuma Pratiği');
  };

  const handleAddWritingChip = (itemId: string, wordIdx: number) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    if (writingChecked[qKey]) return;
    setWritingSelectedIndices((prev) => {
      const current = prev[qKey] || [];
      if (current.includes(wordIdx)) return prev;
      return { ...prev, [qKey]: [...current, wordIdx] };
    });
  };

  const handleRemoveWritingChip = (itemId: string, wordIdx: number) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    if (writingChecked[qKey]) return;
    setWritingSelectedIndices((prev) => {
      const current = prev[qKey] || [];
      return { ...prev, [qKey]: current.filter((i) => i !== wordIdx) };
    });
  };

  const handleResetWritingItem = (itemId: string) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    setWritingSelectedIndices((prev) => ({ ...prev, [qKey]: [] }));
    setWritingChecked((prev) => {
      const copy = { ...prev };
      delete copy[qKey];
      return copy;
    });
  };

  const handleCheckWritingItem = (itemId: string) => {
    if (!activeUnit) return;
    const item = activeUnit.writing.find((w) => w.id === itemId);
    if (!item) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    const chosenIndices = writingSelectedIndices[qKey] || [];
    if (chosenIndices.length === 0) return;

    const built = chosenIndices.map((idx) => item.words[idx]).join(' ');
    const isCorrect = normalizeSentence(built) === normalizeSentence(item.answerEn);
    playTone(isCorrect ? 'correct' : 'wrong');

    const nextChecked = { ...writingChecked, [qKey]: true };
    setWritingChecked(nextChecked);

    const allDone = activeUnit.writing.every(
      (w) => nextChecked[`${activeUnit.unitId}:${w.id}`]
    );
    const allCorrect =
      allDone &&
      activeUnit.writing.every((w) => {
        const wKey = `${activeUnit.unitId}:${w.id}`;
        const idxs = writingSelectedIndices[wKey] || [];
        return normalizeSentence(idxs.map((i) => w.words[i]).join(' ')) === normalizeSentence(w.answerEn);
      });
    tryAwardTabCompletion(activeUnit, 'writing', allDone, allCorrect, 'Yazma Pratiği');
  };

  const handleAnswerGrammar = (itemId: string, option: string) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    if (grammarAnswers[qKey] !== undefined) return;

    const item = activeUnit.grammar.find((g) => g.id === itemId);
    if (!item) return;

    const isCorrect = option === item.answer;
    playTone(isCorrect ? 'correct' : 'wrong');

    const nextAnswers = { ...grammarAnswers, [qKey]: option };
    setGrammarAnswers(nextAnswers);

    const allDone = activeUnit.grammar.every(
      (g) => nextAnswers[`${activeUnit.unitId}:${g.id}`] !== undefined
    );
    const allCorrect =
      allDone &&
      activeUnit.grammar.every(
        (g) => nextAnswers[`${activeUnit.unitId}:${g.id}`] === g.answer
      );
    tryAwardTabCompletion(activeUnit, 'grammar', allDone, allCorrect, 'Dilbilgisi Pratiği');
  };

  const handleAnswerSpeaking = (itemId: string, optionIndex: number) => {
    if (!activeUnit) return;
    const qKey = `${activeUnit.unitId}:${itemId}`;
    if (speakingAnswers[qKey] !== undefined) return;

    const item = activeUnit.speaking.find((s) => s.id === itemId);
    if (!item) return;

    const isCorrect = optionIndex === item.correctIndex;
    playTone(isCorrect ? 'correct' : 'wrong');

    const nextAnswers = { ...speakingAnswers, [qKey]: optionIndex };
    setSpeakingAnswers(nextAnswers);

    const allDone = activeUnit.speaking.every(
      (s) => nextAnswers[`${activeUnit.unitId}:${s.id}`] !== undefined
    );
    const allCorrect =
      allDone &&
      activeUnit.speaking.every(
        (s) => nextAnswers[`${activeUnit.unitId}:${s.id}`] === s.correctIndex
      );
    tryAwardTabCompletion(activeUnit, 'speaking', allDone, allCorrect, 'Konuşma Pratiği');
  };

  const renderAudioControl = (key: string, text: string, label: string, compact = false) => {
    const isPlaying = speakingKey === key;
    const isLoading = loadingKey === key;

    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePlayAudio(key, text);
        }}
        disabled={isLoading}
        aria-label={`${label}: ${text}`}
        className={`btn-tactile inline-flex items-center justify-center gap-1.5 rounded-xl font-bold transition-colors cursor-pointer whitespace-nowrap ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
        } ${
          isPlaying
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
        } disabled:opacity-70`}
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
        ) : isPlaying ? (
          <Square className="h-3.5 w-3.5 fill-current shrink-0" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 shrink-0" />
        )}
        <span>{isLoading ? 'Hazırlanıyor' : isPlaying ? 'Durdur' : label}</span>
      </button>
    );
  };

  const renderSpeedControls = () => (
    <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
      <button
        type="button"
        onClick={() => handleChangeSpeed(LISTENING_NORMAL_RATE)}
        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
          playbackRate === LISTENING_NORMAL_RATE
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        1.0x Normal
      </button>
      <button
        type="button"
        onClick={() => handleChangeSpeed(LISTENING_SLOW_RATE)}
        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
          playbackRate === LISTENING_SLOW_RATE
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        0.75x Yavaş
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6">
      {/* Compact Page Heading */}
      <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            <Wrench className="h-3.5 w-3.5 shrink-0" />
            <span>İngilizce Pratikleri</span>
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Kazanım Etkinlikleri
          </h1>
        </div>
        <div className="hidden shrink-0 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-bold text-emerald-800 sm:block">
          {selectedGrade === 8 ? '8. Sınıf (LGS)' : `${selectedGrade}. Sınıf`} · 10 Ünite
        </div>
      </div>

      {/* Single Unified Main Study Card */}
      {activeUnit && (
        <section className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
          {/* Unified Controls Header */}
          <div className="space-y-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-6 sm:py-4">
            {/* 1. Single-Row Horizontal Scrollable Grade Selector */}
            <div
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:gap-2"
              role="tablist"
              aria-label="Sınıf seviyesi seçimi"
            >
              {WORKSHOP_GRADES.map((grade) => {
                const active = selectedGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectGrade(grade)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {grade === 8 ? '8. Sınıf (LGS)' : `${grade}. Sınıf`}
                  </button>
                );
              })}
            </div>

            {/* 2. Compact Unit Dropdown Selector */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <label htmlFor="workshop-unit-select" className="sr-only">
                  Ünite seçimi
                </label>
                <span
                  className="pointer-events-none absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: gradeMeta?.accentHex || '#059669' }}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                </span>
                <select
                  id="workshop-unit-select"
                  value={activeUnit.unitNumber}
                  onChange={(e) => handleSelectUnit(Number(e.target.value))}
                  className="min-h-[44px] w-full appearance-none rounded-xl border border-slate-200 bg-white pl-11 pr-9 text-sm font-bold text-slate-900 shadow-2xs transition-colors hover:border-emerald-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 cursor-pointer"
                >
                  {gradeUnits.map((unit) => (
                    <option key={unit.unitId} value={unit.unitNumber}>
                      {unit.unitNumber}. Ünite: {unit.title} ({unit.vocabulary.length} Kelime)
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>

              {/* Shared Reading Speed Controls */}
              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  Okuma Hızı:
                </span>
                {renderSpeedControls()}
              </div>
            </div>

            {/* 3. Active Unit Summary Line */}
            <div className="pt-0.5">
              <h2 className="font-display text-base font-bold leading-snug text-slate-900 sm:text-xl">
                {activeUnit.unitNumber}. Ünite: {activeUnit.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-600 line-clamp-2 sm:line-clamp-none">
                <span className="font-bold text-slate-800">Kazanım Odağı:</span>{' '}
                {activeUnit.grammarFocusTr}
              </p>
            </div>

            {/* 4. Single-Row Horizontal Scrollable 6 Skill Tabs */}
            <div
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 pt-0.5"
              role="tablist"
              aria-label="Ünite pratik bölümleri"
            >
              {WORKSHOP_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSwitchTab(tab.id)}
                    className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer sm:px-3.5 ${
                      active
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span className="md:hidden">{tab.shortLabel}</span>
                    <span className="hidden md:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Body */}
          <div className="p-4 sm:p-6">
              {/* 1. VOCABULARY TAB */}
              {activeTab === 'vocabulary' && (
                <div>
                  <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Ünite Kelime &amp; Kalıp Listesi ({activeUnit.vocabulary.length} Öğe)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Ünitede geçen tüm kelimeler, Türkçe anlamları, örnek cümleleri ve sesli telaffuzları.
                      </p>
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={vocabFilter}
                        onChange={(e) => setVocabFilter(e.target.value)}
                        placeholder="Kelime veya anlam ara..."
                        aria-label="Ünite kelimelerinde ara"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      />
                      {vocabFilter && (
                        <button
                          type="button"
                          onClick={() => setVocabFilter('')}
                          aria-label="Filtreyi temizle"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {filteredVocabulary.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                      Aramana uygun kelime bulunamadı.
                    </div>
                  ) : (
                    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredVocabulary.map((item, idx) => {
                        const wordKey = `vocab-word:${activeUnit.unitId}:${idx}`;
                        const exKey = `vocab-ex:${activeUnit.unitId}:${idx}`;
                        return (
                          <article
                            key={`${item.en}-${idx}`}
                            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-300"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="font-display text-base font-bold text-slate-900">
                                    {item.en}
                                  </div>
                                  <div className="mt-0.5 text-sm font-semibold text-emerald-700">
                                    {item.tr}
                                  </div>
                                </div>
                                {renderAudioControl(wordKey, item.en, 'Dinle', true)}
                              </div>

                              <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-xs font-semibold leading-relaxed text-slate-800">
                                    “{item.exampleEn}”
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => handlePlayAudio(exKey, item.exampleEn)}
                                    title="Örnek cümleyi dinle"
                                    aria-label={`Örnek cümleyi dinle: ${item.exampleEn}`}
                                    className={`shrink-0 rounded-lg p-1.5 transition-colors cursor-pointer ${
                                      speakingKey === exKey
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-500 hover:bg-emerald-100 hover:text-emerald-700'
                                    }`}
                                  >
                                    {loadingKey === exKey ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                      <Volume2 className="h-3.5 w-3.5" />
                                    )}
                                  </button>
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                  {item.exampleTr}
                                </p>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* 2. LISTENING TAB */}
              {activeTab === 'listening' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Dinleme Pratiği (5 Soru)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Her sorudaki “Dinle” butonuna bas, duyduğun ifadeye göre doğru seçeneği işaretle.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {activeUnit.listening.map((item, qIdx) => {
                      const qKey = `${activeUnit.unitId}:${item.id}`;
                      const picked = listeningAnswers[qKey];
                      const answered = picked !== undefined;
                      const isCorrect = picked === item.correctIndex;
                      const audioKey = `listen:${qKey}`;
                      const scriptOpen = Boolean(openListeningScripts[qKey]);
                      const toggleScript = () =>
                        setOpenListeningScripts((prev) => ({
                          ...prev,
                          [qKey]: !prev[qKey],
                        }));

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div
                              role="button"
                              tabIndex={0}
                              aria-expanded={scriptOpen}
                              onClick={toggleScript}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  toggleScript();
                                }
                              }}
                              className="min-w-0 flex-1 cursor-pointer select-none rounded-xl p-1 -m-1 transition-colors hover:bg-slate-100/70"
                            >
                              <span className="text-xs font-bold text-emerald-700">
                                Soru {qIdx + 1} / {activeUnit.listening.length}
                              </span>
                              <p className="mt-0.5 text-sm font-bold text-slate-900">
                                {item.promptEn}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleScript();
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                              >
                                {scriptOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                <span>{scriptOpen ? 'Metni Gizle' : 'Metni Göster'}</span>
                              </button>
                              {renderAudioControl(audioKey, item.audioText, 'Dinle')}
                            </div>
                          </div>

                          {scriptOpen && (
                            <div className="animate-fade-up mt-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800 sm:text-sm">
                              {item.audioText}
                            </div>
                          )}

                          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                            {item.options.map((opt, optIdx) => {
                              const isPicked = picked === optIdx;
                              const isAnswer = item.correctIndex === optIdx;
                              let btnStyle =
                                'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40';
                              if (answered) {
                                if (isAnswer) {
                                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                                } else if (isPicked) {
                                  btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                                } else {
                                  btnStyle = 'border-slate-200 bg-white text-slate-400 opacity-75';
                                }
                              }

                              return (
                                <button
                                  key={`${item.id}-opt-${optIdx}`}
                                  type="button"
                                  disabled={answered}
                                  onClick={() => handleAnswerListening(item.id, optIdx)}
                                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer disabled:cursor-default sm:text-sm ${btnStyle}`}
                                >
                                  <span>
                                    <span className="mr-1.5 text-slate-400">
                                      {String.fromCharCode(65 + optIdx)})
                                    </span>
                                    {opt}
                                  </span>
                                  {answered && isAnswer && (
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                  )}
                                  {answered && isPicked && !isAnswer && (
                                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {answered && (
                            <div
                              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                                isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-200 bg-rose-50 text-rose-900'
                              }`}
                            >
                              <div className="font-bold">
                                {isCorrect ? 'Harika! Doğru yanıt.' : 'Yanlış yanıt.'}{' '}
                                <span className="font-normal text-slate-700">
                                  Ses metni: “{item.audioText}”
                                </span>
                              </div>
                              <div className="mt-1">{item.explanationTr}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. READING TAB */}
              {activeTab === 'reading' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          Okuma Parçası
                        </div>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 sm:text-xl">
                          {activeUnit.reading.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {renderAudioControl(
                          `reading:${activeUnit.unitId}`,
                          activeUnit.reading.textEn,
                          'Metni Dinle'
                        )}
                        <button
                          type="button"
                          onClick={() => setShowReadingTr((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          {showReadingTr ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          <span>{showReadingTr ? 'Çeviriyi Gizle' : 'Türkçe Çeviri'}</span>
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 rounded-2xl border border-emerald-100 bg-white p-4 text-sm leading-relaxed text-slate-800 sm:text-base">
                      <InteractiveGlossaryText
                        text={activeUnit.reading.textEn}
                        entries={workshopGlossary}
                        activeWord={activeGlossaryWord}
                        onSelectWord={(entry) =>
                          setActiveGlossaryWord((prev) =>
                            prev?.word.toLowerCase() === entry.word.toLowerCase() ? null : entry
                          )
                        }
                      />
                    </p>

                    <GlossaryDefinitionBox
                      entry={activeGlossaryWord}
                      grade={selectedGrade}
                      onClear={() => setActiveGlossaryWord(null)}
                      emptyText="Parçadaki vurgulu kelimelere tıklayarak Türkçe anlamını ve telaffuzunu gör."
                      className="mt-3"
                    />

                    {showReadingTr && (
                      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        <span className="font-bold text-slate-800">Türkçe Çeviri: </span>
                        {activeUnit.reading.textTr}
                      </p>
                    )}
                  </div>

                  <div>
                    <h4 className="font-display text-base font-bold text-slate-900">
                      Doğru / Yanlış Soruları (4 Soru)
                    </h4>
                    <p className="text-xs text-slate-500">
                      Yukarıdaki okuma parçasına göre cümlelerin Doğru (True) mu Yanlış (False) mı olduğunu seç.
                    </p>

                    <div className="mt-3.5 space-y-3">
                      {activeUnit.reading.questions.map((q, qIdx) => {
                        const qKey = `${activeUnit.unitId}:${q.id}`;
                        const picked = readingAnswers[qKey];
                        const answered = picked !== undefined;
                        const isCorrect = picked === q.isTrue;

                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-slate-200 bg-white p-4"
                          >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                              <div className="text-sm font-bold text-slate-900">
                                <span className="mr-2 text-emerald-700">{qIdx + 1}.</span>
                                {q.statementEn}
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                {[
                                  { val: true, label: 'True' },
                                  { val: false, label: 'False' },
                                ].map((btn) => {
                                  const isPicked = picked === btn.val;
                                  const isAnswer = q.isTrue === btn.val;
                                  let cls =
                                    'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50';
                                  if (answered) {
                                    if (isAnswer) {
                                      cls = 'border-emerald-500 bg-emerald-600 text-white';
                                    } else if (isPicked) {
                                      cls = 'border-rose-500 bg-rose-600 text-white';
                                    } else {
                                      cls = 'border-slate-200 bg-slate-50 text-slate-400 opacity-70';
                                    }
                                  }

                                  return (
                                    <button
                                      key={String(btn.val)}
                                      type="button"
                                      disabled={answered}
                                      onClick={() => handleAnswerReading(q.id, btn.val)}
                                      className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer disabled:cursor-default whitespace-nowrap ${cls}`}
                                    >
                                      {btn.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {answered && (
                              <div
                                className={`mt-3 rounded-xl border px-3.5 py-2 text-xs ${
                                  isCorrect
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                    : 'border-rose-200 bg-rose-50 text-rose-900'
                                }`}
                              >
                                <span className="font-bold">
                                  {isCorrect ? 'Doğru!' : 'Yanlış.'}{' '}
                                </span>
                                {q.explanationTr}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. WRITING TAB */}
              {activeTab === 'writing' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Yazma Pratiği: Karışık Kelimelerden Cümle Kur (5 Etkinlik)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Aşağıdaki kelime kutucuklarına sırayla dokunarak anlamlı İngilizce cümleyi oluştur ve kontrol et.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {activeUnit.writing.map((item, wIdx) => {
                      const qKey = `${activeUnit.unitId}:${item.id}`;
                      const selectedIdx = writingSelectedIndices[qKey] || [];
                      const isChecked = Boolean(writingChecked[qKey]);
                      const builtSentence = selectedIdx.map((i) => item.words[i]).join(' ');
                      const isCorrect =
                        isChecked &&
                        normalizeSentence(builtSentence) === normalizeSentence(item.answerEn);

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold text-emerald-700">
                                Etkinlik {wIdx + 1} / {activeUnit.writing.length}
                              </span>
                              <p className="mt-0.5 text-sm font-bold text-slate-900">
                                {item.promptEn}
                              </p>
                            </div>
                            {isChecked &&
                              renderAudioControl(
                                `writing:${qKey}`,
                                item.answerEn,
                                'Cümleyi Dinle',
                                true
                              )}
                          </div>

                          {/* Answer Construction Tray */}
                          <div
                            className={`mt-3 min-h-[54px] rounded-xl border-2 border-dashed p-2.5 transition-colors ${
                              isChecked
                                ? isCorrect
                                  ? 'border-emerald-400 bg-emerald-50/70'
                                  : 'border-rose-300 bg-rose-50/70'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {selectedIdx.length === 0 ? (
                              <div className="flex h-8 items-center text-xs text-slate-400">
                                Kelime kutucuklarına dokunarak cümleyi buraya kur...
                              </div>
                            ) : (
                              <div className="flex flex-wrap gap-2">
                                {selectedIdx.map((wordIdx, orderPos) => (
                                  <button
                                    key={`${item.id}-sel-${orderPos}-${wordIdx}`}
                                    type="button"
                                    disabled={isChecked}
                                    onClick={() => handleRemoveWritingChip(item.id, wordIdx)}
                                    className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-2xs hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 cursor-pointer disabled:cursor-default sm:text-sm"
                                  >
                                    {item.words[wordIdx]}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Available Word Chips */}
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.words.map((word, wordIdx) => {
                              const used = selectedIdx.includes(wordIdx);
                              return (
                                <button
                                  key={`${item.id}-bank-${wordIdx}`}
                                  type="button"
                                  disabled={used || isChecked}
                                  onClick={() => handleAddWritingChip(item.id, wordIdx)}
                                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all sm:text-sm ${
                                    used
                                      ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-default'
                                      : 'border-slate-300 bg-white text-slate-800 shadow-2xs hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer'
                                  }`}
                                >
                                  {word}
                                </button>
                              );
                            })}
                          </div>

                          {/* Action Buttons */}
                          <div className="mt-4 flex flex-wrap items-center gap-2.5">
                            {!isChecked && (
                              <button
                                type="button"
                                disabled={selectedIdx.length === 0}
                                onClick={() => handleCheckWritingItem(item.id)}
                                className="btn-tactile rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 cursor-pointer"
                              >
                                Kontrol Et
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleResetWritingItem(item.id)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>Temizle</span>
                            </button>
                          </div>

                          {isChecked && (
                            <div
                              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                                isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-200 bg-rose-50 text-rose-900'
                              }`}
                            >
                              <div className="font-bold">
                                {isCorrect
                                  ? 'Mükemmel! Doğru cümleyi kurdun.'
                                  : `Doğru cümle: "${item.answerEn}"`}
                              </div>
                              <div className="mt-1">
                                <span className="font-semibold">Türkçe anlamı:</span> {item.promptTr} · {item.explanationTr}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5. GRAMMAR TAB */}
              {activeTab === 'grammar' && (
                <div className="space-y-5">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Dilbilgisi Pratiği: Boşluk Doldurma (5 Soru)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Ünite kalıbı: <span className="font-semibold text-emerald-700">{activeUnit.grammarFocusTr}</span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {activeUnit.grammar.map((item, gIdx) => {
                      const qKey = `${activeUnit.unitId}:${item.id}`;
                      const picked = grammarAnswers[qKey];
                      const answered = picked !== undefined;
                      const isCorrect = picked === item.answer;
                      const fullSentence = `${item.before} ${item.answer} ${item.after}`.replace(/\s+/g, ' ').trim();

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold text-emerald-700">
                                Soru {gIdx + 1} / {activeUnit.grammar.length}
                              </span>
                              <p className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                                {item.before}{' '}
                                <span
                                  className={`mx-1 inline-block min-w-[72px] rounded-lg border px-2.5 py-0.5 text-center ${
                                    answered
                                      ? isCorrect
                                        ? 'border-emerald-400 bg-emerald-100 text-emerald-800'
                                        : 'border-rose-300 bg-rose-100 text-rose-800'
                                      : 'border-emerald-300 bg-white text-emerald-700'
                                  }`}
                                >
                                  {answered ? picked : '____'}
                                </span>{' '}
                                {item.after}
                              </p>
                            </div>

                            {answered &&
                              renderAudioControl(
                                `grammar:${qKey}`,
                                fullSentence,
                                'Cümleyi Dinle',
                                true
                              )}
                          </div>

                          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                            {item.options.map((opt) => {
                              const isPicked = picked === opt;
                              const isAnswer = opt === item.answer;
                              let cls =
                                'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40';
                              if (answered) {
                                if (isAnswer) {
                                  cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                                } else if (isPicked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                } else {
                                  cls = 'border-slate-200 bg-white text-slate-400 opacity-75';
                                }
                              }

                              return (
                                <button
                                  key={`${item.id}-${opt}`}
                                  type="button"
                                  disabled={answered}
                                  onClick={() => handleAnswerGrammar(item.id, opt)}
                                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer disabled:cursor-default sm:text-sm ${cls}`}
                                >
                                  <span>{opt}</span>
                                  {answered && isAnswer && (
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                  )}
                                  {answered && isPicked && !isAnswer && (
                                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {answered && (
                            <div
                              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                                isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-200 bg-rose-50 text-rose-900'
                              }`}
                            >
                              <span className="font-bold">
                                {isCorrect
                                  ? 'Doğru cevap!'
                                  : `Doğru seçenek: "${item.answer}".`}{' '}
                              </span>
                              {item.translationTr} · {item.explanationTr}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 6. SPEAKING TAB */}
              {activeTab === 'speaking' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Konuşma Pratiği: Soru &amp; Cevap Eşleştirme (4 Diyalog)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Konuşmacının sorusunu dinle, diyaloğu tamamlayan en uygun cevabı seç.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {activeUnit.speaking.map((item, sIdx) => {
                      const qKey = `${activeUnit.unitId}:${item.id}`;
                      const picked = speakingAnswers[qKey];
                      const answered = picked !== undefined;
                      const isCorrect = picked === item.correctIndex;

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <span className="text-xs font-bold text-emerald-700">
                                Diyalog {sIdx + 1} / {activeUnit.speaking.length}
                              </span>
                              <p className="mt-1 font-display text-base font-bold text-slate-900">
                                “{item.speakerPromptEn}”
                              </p>
                            </div>
                            {renderAudioControl(
                              `speak-q:${qKey}`,
                              item.speakerPromptEn,
                              'Soruyu Dinle'
                            )}
                          </div>

                          <div className="mt-4 space-y-2.5">
                            {item.options.map((opt, optIdx) => {
                              const isPicked = picked === optIdx;
                              const isAnswer = item.correctIndex === optIdx;
                              const optAudioKey = `speak-opt:${qKey}:${optIdx}`;

                              let cls =
                                'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40';
                              if (answered) {
                                if (isAnswer) {
                                  cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                                } else if (isPicked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                } else {
                                  cls = 'border-slate-200 bg-white text-slate-400 opacity-75';
                                }
                              }

                              return (
                                <div
                                  key={`${item.id}-opt-${optIdx}`}
                                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors ${cls}`}
                                >
                                  <button
                                    type="button"
                                    disabled={answered}
                                    onClick={() => handleAnswerSpeaking(item.id, optIdx)}
                                    className="flex flex-1 items-center gap-2 text-left text-xs font-bold cursor-pointer disabled:cursor-default sm:text-sm"
                                  >
                                    <span className="text-slate-400">
                                      {String.fromCharCode(65 + optIdx)})
                                    </span>
                                    <span className="flex-1">{opt}</span>
                                    {answered && isAnswer && (
                                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                    )}
                                    {answered && isPicked && !isAnswer && (
                                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                                    )}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handlePlayAudio(optAudioKey, opt)}
                                    aria-label={`Seçeneği dinle: ${opt}`}
                                    title="Seçeneği dinle"
                                    className={`shrink-0 rounded-lg p-1.5 transition-colors cursor-pointer ${
                                      speakingKey === optAudioKey
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-500 hover:bg-emerald-100 hover:text-emerald-700'
                                    }`}
                                  >
                                    {loadingKey === optAudioKey ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                      <Volume2 className="h-3.5 w-3.5" />
                                    )}
                                  </button>
                                </div>
                              );
                            })}
                          </div>

                          {answered && (
                            <div
                              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                                isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-200 bg-rose-50 text-rose-900'
                              }`}
                            >
                              <span className="font-bold">
                                {isCorrect
                                  ? 'Harika diyalog!'
                                  : `Doğru cevap: "${item.options[item.correctIndex]}".`}{' '}
                              </span>
                              ({item.speakerPromptTr}) — {item.explanationTr}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>
      )}
    </div>
  );
}
