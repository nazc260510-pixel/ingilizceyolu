import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  KeyRound,
  Layers,
  MapPin,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ShareResultCard } from '@/src/components/ShareResultCard';
import { TutoringSupportCard } from '@/src/components/TutoringSupportCard';
import { useTeacherMode } from '@/src/context/TeacherContext';
import { getGradeMeta, getUnitMeta, getUnitsByGrade } from '@/src/data/curriculumData';
import {
  getUnitQuizQuestions,
  type UnitQuizQuestion,
} from '@/src/data/unitQuizData';
import type { GradeLevel } from '@/src/types/curriculum';
import { playTone } from '@/src/utils/soundFx';
import {
  parseStructuredPassage,
  type ParsedStimulusTable,
} from '@/src/utils/stimulusTableParser';

interface UnitTestViewProps {
  grade: GradeLevel;
  unitNumber: number;
  questionNumber: number; // 1-based
  showResult: boolean;
  onNavigateQuestion: (grade: GradeLevel, unitNumber: number, nextQuestion: number) => void;
  onNavigateResult: (grade: GradeLevel, unitNumber: number) => void;
  onReturnToUnit: (unitId: string, initialModule?: 'grammar' | 'vocabulary') => void;
  onCompleteTest: (unitId: string, scorePercent: number) => void;
  onQuestionChecked?: (question: UnitQuizQuestion, grade: GradeLevel, unitNumber: number, pickedIndex: number, questionNumber: number) => void;
  onOpenContact?: () => void;
  onCelebrate: () => void;
}

interface StoredQuizSession {
  answers: Record<number, number>; // 1-based questionNumber -> chosen optionIndex
  checked?: Record<number, boolean>; // 1-based questionNumber -> locked after checking
  xpAwarded?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function getSessionKey(grade: GradeLevel, unitNumber: number) {
  return `ingilizceakademi_unit_quiz_${grade}_${unitNumber}`;
}

function loadSession(grade: GradeLevel, unitNumber: number): StoredQuizSession {
  try {
    const raw = window.sessionStorage.getItem(getSessionKey(grade, unitNumber));
    if (!raw) return { answers: {}, checked: {} };
    const parsed = JSON.parse(raw) as StoredQuizSession;
    return {
      answers: parsed && typeof parsed.answers === 'object' ? parsed.answers : {},
      checked: parsed && typeof parsed.checked === 'object' ? parsed.checked : {},
      xpAwarded: Boolean(parsed?.xpAwarded),
    };
  } catch {
    return { answers: {}, checked: {} };
  }
}

function saveSession(grade: GradeLevel, unitNumber: number, session: StoredQuizSession) {
  try {
    window.sessionStorage.setItem(getSessionKey(grade, unitNumber), JSON.stringify(session));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function clearSession(grade: GradeLevel, unitNumber: number) {
  try {
    window.sessionStorage.removeItem(getSessionKey(grade, unitNumber));
  } catch {
    // ignore
  }
}

function renderTableCellContent(cell: string) {
  const checkMatch = cell.match(/^(.*?)\s*\((✓|✗|×)\)\s*$/);
  if (checkMatch) {
    const label = checkMatch[1].trim();
    const isYes = checkMatch[2] === '✓';
    return (
      <span className="inline-flex items-center gap-2">
        {label && <span>{label}</span>}
        <span
          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            isYes
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-rose-100 text-rose-700'
          }`}
          aria-label={isYes ? 'Yes' : 'No'}
        >
          {isYes ? '✓' : '✗'}
        </span>
      </span>
    );
  }
  return cell;
}

export function StructuredTableCard({
  table,
  label = 'Information & Table',
}: {
  table: ParsedStimulusTable;
  label?: string;
}) {
  const isNarrowIndexCol = table.headers[0] === '#' || table.headers[0] === 'Step';

  return (
    <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-sky-50/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{table.caption || label}</span>
        </div>
        {table.caption && (
          <span className="text-[11px] font-semibold text-sky-700/80">{label}</span>
        )}
      </div>

      {table.introText && (
        <p className="border-b border-slate-200 bg-slate-50/60 px-4 py-3 text-sm font-medium leading-relaxed text-slate-800">
          {table.introText}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              {table.headers.map((head, hIdx) => (
                <th
                  key={`${head}-${hIdx}`}
                  className={`border-r border-slate-700/60 px-3.5 py-2.5 text-xs font-bold whitespace-nowrap last:border-r-0 ${
                    hIdx === 0 && isNarrowIndexCol ? 'w-12 text-center' : ''
                  }`}
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={`${rIdx}-${cIdx}`}
                    className={`border-t border-r border-slate-200 px-3.5 py-2.5 align-middle last:border-r-0 ${
                      cIdx === 0
                        ? isNarrowIndexCol
                          ? 'text-center font-bold text-sky-800 tabular-nums'
                          : 'font-bold text-slate-900 whitespace-nowrap'
                        : 'text-slate-700'
                    }`}
                  >
                    {renderTableCellContent(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.footerQuote && (
        <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 text-center text-xs font-semibold italic text-slate-600">
          {table.footerQuote}
        </div>
      )}
    </div>
  );
}

export function QuestionStimulus({ question }: { question: Pick<UnitQuizQuestion, 'format' | 'dialogueLines' | 'passage' | 'invitation' | 'chatMessages' | 'table'> }) {
  if (question.format === 'dialogue' && question.dialogueLines) {
    return (
      <div className="mb-5 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        {question.dialogueLines.map((line, i) => (
          <div key={`${line.speaker}-${i}`} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5">
            <span className="inline-flex w-fit shrink-0 items-center rounded-md bg-white px-2 py-0.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
              {line.speaker}:
            </span>
            <span className="text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
              {line.text}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (question.format === 'reading' && question.passage) {
    const parsedTable = parseStructuredPassage(question.passage);
    if (parsedTable) {
      return <StructuredTableCard table={parsedTable} />;
    }

    return (
      <div className="mb-5 rounded-2xl border border-sky-200 bg-sky-50/50 p-4 sm:p-5">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-sky-800">
          <BookOpen className="h-3.5 w-3.5" />
          Reading Passage
        </div>
        <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
          {question.passage}
        </p>
      </div>
    );
  }

  if (question.format === 'invitation' && question.invitation) {
    const inv = question.invitation;
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border-2 border-dashed border-orange-300 bg-gradient-to-br from-orange-50 via-amber-50/60 to-white p-5 sm:p-6">
        <div className="text-center">
          <div className="text-[11px] font-bold uppercase tracking-widest text-orange-700">
            Invitation Card
          </div>
          <h4 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            {inv.title}
          </h4>
          {inv.subtitle && (
            <p className="mt-0.5 text-sm font-medium text-slate-600">{inv.subtitle}</p>
          )}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl bg-white/90 p-4 text-sm text-slate-800 ring-1 ring-orange-100 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <div>
              <span className="font-bold">Date: </span>
              {inv.date}
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <div>
              <span className="font-bold">Time: </span>
              {inv.time}
            </div>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <div>
              <span className="font-bold">Place: </span>
              {inv.place}
            </div>
          </div>
          {inv.fee && (
            <div className="sm:col-span-2">
              <span className="font-bold text-orange-800">Fee: </span>
              {inv.fee}
            </div>
          )}
          {inv.rsvp && (
            <div className="sm:col-span-2 text-xs font-semibold text-slate-600">
              <span className="font-bold text-slate-800">RSVP: </span>
              {inv.rsvp}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (question.format === 'chat' && question.chatMessages) {
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#EFEAE2]">
        <div className="flex items-center gap-2 bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Friends Group · Chat</span>
        </div>
        <div className="space-y-2.5 p-4">
          {question.chatMessages.map((msg, i) => (
            <div
              key={`${msg.sender}-${i}`}
              className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm shadow-xs ${
                  msg.isMe
                    ? 'rounded-tr-sm bg-emerald-100 text-slate-900'
                    : 'rounded-tl-sm bg-white text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-emerald-800">{msg.sender}</span>
                  {msg.time && <span className="text-[10px] text-slate-400 tabular-nums">{msg.time}</span>}
                </div>
                <p className="mt-0.5 leading-snug">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (question.format === 'table' && question.table) {
    return (
      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {question.table.caption && (
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700">
            {question.table.caption}
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                {question.table.headers.map((head) => (
                  <th key={head} className="px-3.5 py-2.5 text-xs font-bold whitespace-nowrap">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {question.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={`${rIdx}-${cIdx}`}
                      className={`border-t border-slate-200 px-3.5 py-2.5 ${
                        cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}


export function UnitTestView({
  grade,
  unitNumber,
  questionNumber,
  showResult,
  onNavigateQuestion,
  onNavigateResult,
  onReturnToUnit,
  onCompleteTest,
  onQuestionChecked,
  onOpenContact,
  onCelebrate,
}: UnitTestViewProps) {
  const gradeMeta = getGradeMeta(grade);
  const unitMeta = useMemo(
    () => getUnitsByGrade(grade).find((u) => u.unitNumber === unitNumber) || getUnitMeta(`g${grade}-u${unitNumber}`),
    [grade, unitNumber]
  );
  const unitId = unitMeta?.id || `g${grade}-u${unitNumber}`;
  const nextUnitMeta = useMemo(
    () => getUnitsByGrade(grade).find((u) => u.unitNumber === unitNumber + 1),
    [grade, unitNumber]
  );

  const questions = useMemo(
    () => getUnitQuizQuestions(grade, unitNumber),
    [grade, unitNumber]
  );

  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [session, setSession] = useState<StoredQuizSession>(() =>
    loadSession(grade, unitNumber)
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [selectionError, setSelectionError] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const awardedRef = useRef(false);

  // Sync session, selected option & locked check state when route changes
  useEffect(() => {
    const loaded = loadSession(grade, unitNumber);
    setSession(loaded);
    const existingPick = loaded.answers[questionNumber];
    setSelectedOption(typeof existingPick === 'number' ? existingPick : null);
    setIsChecked(Boolean(loaded.checked?.[questionNumber] && typeof existingPick === 'number'));
    setSelectionError(false);
    awardedRef.current = Boolean(loaded.xpAwarded);
  }, [grade, unitNumber, questionNumber, showResult]);

  // Trigger XP completion once when landing on result screen (called unconditionally)
  useEffect(() => {
    if (!showResult || questions.length === 0) return;
    const loaded = loadSession(grade, unitNumber);
    const hasAnyAnswer = Object.keys(loaded.answers).length > 0;
    if (hasAnyAnswer && !loaded.xpAwarded && !awardedRef.current) {
      awardedRef.current = true;
      const nextSession: StoredQuizSession = { ...loaded, xpAwarded: true };
      saveSession(grade, unitNumber, nextSession);
      setSession(nextSession);
      const earnedPct = Math.round(
        (questions.reduce(
          (sum, q, idx) => sum + (loaded.answers[idx + 1] === q.correctIndex ? 1 : 0),
          0
        ) /
          questions.length) *
          100
      );
      onCompleteTest(unitId, earnedPct);
      if (earnedPct >= 60) {
        onCelebrate();
      }
    }
  }, [showResult, grade, unitNumber, unitId, questions, onCompleteTest, onCelebrate]);

  // Empty unit state (no questions added yet for this unit)
  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-20 pt-8 sm:px-6">
        <button
          type="button"
          onClick={() => onReturnToUnit(unitId, 'grammar')}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Ünite Konusuna Dön
        </button>

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-xs sm:p-10">
          <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${gradeMeta.accentSoft}`}>
            <Sparkles className={`h-7 w-7 ${gradeMeta.accentText}`} />
          </div>
          <div className={`text-xs font-bold ${gradeMeta.accentText}`}>
            {gradeMeta.title} · Unit {unitNumber} / Ünite {unitNumber}
            {unitMeta ? ` · ${unitMeta.title} / ${unitMeta.titleTr}` : ''}
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Ünite Testi Hazırlanıyor
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Bu ünitenin soruları çok yakında eklenecek, şimdilik kelime listesine göz atabilirsin.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onReturnToUnit(unitId, 'vocabulary')}
              style={{ backgroundColor: gradeMeta.accentHex }}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-xs hover:opacity-90 cursor-pointer"
            >
              <Layers className="h-4 w-4" />
              Kelime Listesine Göz At
            </button>
            <button
              type="button"
              onClick={() => onReturnToUnit(unitId, 'grammar')}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Üniteye Dön
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Clamp question index safely
  const safeQNumber = Math.min(Math.max(1, questionNumber), questions.length);
  const currentQuestion = questions[safeQNumber - 1];
  const currentIsCorrect = selectedOption === currentQuestion.correctIndex;

  // Score calculation & topic grouping for result page
  const totalQuestions = questions.length;
  const correctCount = questions.reduce((sum, q, idx) => {
    const picked = session.answers[idx + 1];
    return sum + (picked === q.correctIndex ? 1 : 0);
  }, 0);
  const wrongCount = totalQuestions - correctCount;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const handleRestart = () => {
    clearSession(grade, unitNumber);
    setSession({ answers: {}, checked: {} });
    setSelectedOption(null);
    setIsChecked(false);
    setReviewOpen(false);
    awardedRef.current = false;
    onNavigateQuestion(grade, unitNumber, 1);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) {
      setSelectionError(true);
      playTone('wrong');
      return;
    }

    const nextSession: StoredQuizSession = {
      ...session,
      answers: {
        ...session.answers,
        [safeQNumber]: selectedOption,
      },
      checked: {
        ...(session.checked || {}),
        [safeQNumber]: true,
      },
    };
    saveSession(grade, unitNumber, nextSession);
    setSession(nextSession);
    setIsChecked(true);
    setSelectionError(false);

    if (onQuestionChecked) {
      onQuestionChecked(currentQuestion, grade, unitNumber, selectedOption, safeQNumber);
    }

    if (selectedOption === currentQuestion.correctIndex) {
      playTone('correct');
    } else {
      playTone('wrong');
    }
  };

  const handleAdvance = () => {
    if (safeQNumber >= totalQuestions) {
      onNavigateResult(grade, unitNumber);
    } else {
      onNavigateQuestion(grade, unitNumber, safeQNumber + 1);
    }
  };

  // ---------------- RESULT SCREEN (?sonuc=1) ----------------
  if (showResult) {
    const motivation =
      scorePercent === 100
        ? 'Muhteşem! Tüm soruları doğru yanıtladın. Harika bir başarı!'
        : scorePercent >= 80
        ? 'Tebrikler! Konuya çok iyi hakimsin, küçük tekrarlarla tam puana ulaşabilirsin.'
        : scorePercent >= 60
        ? 'Güzel ilerleme! Yanlış yaptığın soruların çözümlerini inceleyip tekrar dene.'
        : 'Harika bir başlangıç! Kelimeleri tekrar edip testi yeniden çözerek puanını yükseltebilirsin.';

    // Group questions by topic for smart analysis
    const strongTopicsMap = new Map<string, number>();
    const weakTopicsMap = new Map<string, number>();
    questions.forEach((q, idx) => {
      const label = q.topic || 'Genel Değerlendirme';
      const picked = session.answers[idx + 1];
      if (picked === q.correctIndex) {
        strongTopicsMap.set(label, (strongTopicsMap.get(label) || 0) + 1);
      } else {
        weakTopicsMap.set(label, (weakTopicsMap.get(label) || 0) + 1);
      }
    });
    const strongTopics = Array.from(strongTopicsMap.entries());
    const weakTopics = Array.from(weakTopicsMap.entries());

    return (
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
          <span>
            {gradeMeta.title} · Unit {unitNumber} / Ünite {unitNumber}
            {unitMeta ? ` (${unitMeta.title} / ${unitMeta.titleTr})` : ''}
          </span>
          <span className="tabular-nums">Sonuç Ekranı</span>
        </div>


        {/* Başarı Karnesi */}
        <section
          className={`animate-pop rounded-3xl border-2 p-6 text-center shadow-sm sm:p-9 ${
            scorePercent >= 60
              ? 'border-emerald-200 bg-white'
              : 'border-amber-200 bg-white'
          }`}
        >
          <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${gradeMeta.accentSoft}`}>
            <Trophy className={`h-8 w-8 ${scorePercent >= 60 ? 'text-amber-500' : 'text-slate-500'}`} />
          </div>
          <div className={`text-xs font-bold uppercase tracking-wider ${gradeMeta.accentText}`}>
            {gradeMeta.title} · Unit {unitNumber} / Ünite {unitNumber}{unitMeta ? ` · ${unitMeta.title} / ${unitMeta.titleTr}` : ''}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
            Başarı Karnesi
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            {motivation}
          </p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="font-display text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
                %{scorePercent}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-slate-500">Başarı</div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5">
              <div className="font-display text-2xl font-bold text-emerald-700 tabular-nums sm:text-3xl">
                {correctCount}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-emerald-800">Doğru</div>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5">
              <div className="font-display text-2xl font-bold text-rose-700 tabular-nums sm:text-3xl">
                {wrongCount}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-rose-800">Yanlış</div>
            </div>
          </div>

          {/* Akıllı Konu / Kazanım Analizi */}
          <div className="mt-7 space-y-4 text-left">
            {strongTopics.length > 0 && (
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5">
                <h2 className="font-display text-base font-bold text-emerald-950 sm:text-lg">
                  🌟 İyi Olduğun Konular
                </h2>
                <p className="mt-1 text-xs font-medium text-emerald-800 sm:text-sm">
                  Harika gidiyorsun! Aşağıdaki kazanımlarda doğru cevap vererek güçlü olduğunu gösterdin:
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {strongTopics.map(([topic, count]) => (
                    <li
                      key={`strong-${topic}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-900 shadow-xs sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{topic}</span>
                      <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-800 tabular-nums">
                        {count} doğru
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {weakTopics.length > 0 ? (
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
                <h2 className="font-display text-base font-bold text-amber-950 sm:text-lg">
                  📚 Tekrar Çalışman Gereken Konular
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {weakTopics.map(([topic, count]) => (
                    <li
                      key={`weak-${topic}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-900 shadow-xs sm:text-sm"
                    >
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      <span>{topic}</span>
                      <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-[11px] font-bold text-rose-800 tabular-nums">
                        {count} yanlış
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-xl border border-amber-200 bg-white/80 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-amber-950 sm:text-sm">
                  Bu konulardaki hatalarını gidermek için ünite kelime kartlarına ve konu özetine tekrar göz atmalısın.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 text-center">
                <h2 className="font-display text-base font-bold text-emerald-950 sm:text-lg">
                  🎉 Tam Başarı!
                </h2>
                <p className="mt-1 text-sm font-semibold text-emerald-900">
                  Tebrikler! Bu ünitedeki tüm konularda tam başarı sağladın.
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => onReturnToUnit(unitId, weakTopics.length > 0 ? 'vocabulary' : 'grammar')}
              style={{ backgroundColor: gradeMeta.accentHex }}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white hover:opacity-90 cursor-pointer"
            >
              <Layers className="h-4 w-4" />
              Hatalı Konuları Tekrar Et / Üniteye Dön
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Testi Tekrar Çöz
            </button>

            {nextUnitMeta && (
              <button
                type="button"
                onClick={() => onNavigateQuestion(grade, nextUnitMeta.unitNumber, 1)}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <span>Sonraki Üniteye Geç</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* Detailed answer review toggle */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <button
            type="button"
            onClick={() => setReviewOpen((o) => !o)}
            className="flex w-full items-center justify-between text-left font-display text-base font-bold text-slate-900 cursor-pointer"
          >
            <span>Tüm Soruların Çözüm Açıklamaları</span>
            {reviewOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
          </button>

          {reviewOpen && (
            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
              {questions.map((q, idx) => {
                const picked = session.answers[idx + 1];
                const right = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 text-sm ${
                      right
                        ? 'border-emerald-200 bg-emerald-50/70'
                        : 'border-rose-200 bg-rose-50/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 font-bold text-slate-900">
                      <span>
                        {idx + 1}. {q.question}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-xs ${
                          right ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {right ? 'Doğru' : `Doğru: ${OPTION_LETTERS[q.correctIndex]}`}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600">
                      Konu: {q.topic}
                    </div>
                    <p className="mt-1.5 leading-relaxed text-slate-700">{q.explanationTr}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <ShareResultCard
          title={`İngilizce Akademi · ${gradeMeta.title} Ünite ${unitNumber} Sonucum`}
          summaryLine={`${gradeMeta.title} · Ünite ${unitNumber}: %${scorePercent} başarı (${correctCount} doğru, ${wrongCount} yanlış)`}
          shareText={`İngilizce Akademi'de ${gradeMeta.title} Ünite ${unitNumber}${unitMeta ? ` (${unitMeta.title})` : ''} testinde %${scorePercent} başarı yakaladım! (${correctCount} doğru / ${wrongCount} yanlış)`}
        />

        {onOpenContact && <TutoringSupportCard onOpenContact={onOpenContact} />}
      </div>
    );
  }

  // ---------------- QUESTION SCREEN (?sinif=X&unite=Y&soru=Z) ----------------
  const progressPercent = Math.round(((safeQNumber - (isChecked ? 0 : 1)) / totalQuestions) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6">
      {/* Top breadcrumb & badge */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${gradeMeta.accentSoft} ${gradeMeta.accentText} ${gradeMeta.accentBorder}`}>
          <span>{gradeMeta.title} · Unit {unitNumber} / Ünite {unitNumber}</span>
          {unitMeta && <span className="opacity-80">· {unitMeta.title} / {unitMeta.titleTr}</span>}
        </div>
        <div className="text-xs font-bold text-slate-700 tabular-nums">
          Soru {safeQNumber} / {totalQuestions}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Test İlerlemesi</span>
        <span className="tabular-nums">%{progressPercent}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.max(8, progressPercent)}%`, backgroundColor: gradeMeta.accentHex }}
        />
      </div>


      {/* Question Card */}
      <article
        key={`${grade}-${unitNumber}-${safeQNumber}`}
        className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-sm font-bold text-slate-900">
            Question {safeQNumber}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {currentQuestion.badge && (
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {currentQuestion.badge}
              </span>
            )}
            {isTeacher && (
              <button
                type="button"
                onClick={() => setShowTeacherKey((v) => !v)}
                className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  showTeacherKey
                    ? 'border-amber-300 bg-amber-100 text-amber-950'
                    : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>{showTeacherKey ? 'Cevabı Gizle' : 'Cevapları Göster'}</span>
              </button>
            )}
          </div>
        </div>

        {isTeacher && showTeacherKey && (
          <div className="animate-fade-up mb-4 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-950">
            <div className="font-bold">
              Öğretmen Cevap Anahtarı: {OPTION_LETTERS[currentQuestion.correctIndex]}){' '}
              {currentQuestion.options[currentQuestion.correctIndex]}
            </div>
            <p className="mt-1 text-amber-900">{currentQuestion.explanationTr}</p>
          </div>
        )}

        <QuestionStimulus question={currentQuestion} />

        <h1 className="whitespace-pre-line font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {currentQuestion.question}
        </h1>

        <div className="mt-5 space-y-3" role="radiogroup" aria-label="Cevap şıkları">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;
            const showAsCorrect = isChecked && isRightOption;
            const showAsWrong = isChecked && isSelected && !isRightOption;

            let optionClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 cursor-pointer';
            let letterClasses = 'bg-slate-100 text-slate-700';
            let inlineStyle: React.CSSProperties | undefined;
            let letterStyle: React.CSSProperties | undefined;

            if (showAsCorrect) {
              optionClasses =
                'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs cursor-default';
              letterClasses = 'bg-emerald-600 text-white';
            } else if (showAsWrong) {
              optionClasses =
                'border-rose-500 bg-rose-50 text-rose-950 shadow-xs cursor-default';
              letterClasses = 'bg-rose-600 text-white';
            } else if (isChecked) {
              optionClasses =
                'border-slate-200 bg-slate-50/70 text-slate-500 cursor-default';
            } else if (isSelected) {
              optionClasses = 'text-slate-950 shadow-xs cursor-pointer';
              inlineStyle = {
                borderColor: gradeMeta.accentHex,
                backgroundColor: `${gradeMeta.accentHex}12`,
              };
              letterStyle = {
                backgroundColor: gradeMeta.accentHex,
                color: '#ffffff',
              };
              letterClasses = '';
            }

            return (
              <button
                key={`${currentQuestion.id}-opt-${idx}`}
                type="button"
                role="radio"
                disabled={isChecked}
                aria-checked={isSelected}
                onClick={() => {
                  if (isChecked) return;
                  setSelectedOption(idx);
                  setSelectionError(false);
                }}
                style={inlineStyle}
                className={`flex w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-4 text-left text-base font-semibold transition-all sm:px-5 sm:text-lg ${optionClasses}`}
              >
                <span
                  style={letterStyle}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold ${letterClasses}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
                {showAsCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                {showAsWrong && <XCircle className="h-5 w-5 shrink-0 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {/* Instant Çözüm Açıklaması Kutusu (after pressing Cevabı Kontrol Et) */}
        {isChecked && (
          <section
            aria-label="Çözüm açıklaması"
            className={`animate-fade-up mt-6 rounded-2xl border-2 p-4 sm:p-5 ${
              currentIsCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-rose-300 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {currentIsCorrect ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              )}
              <div className="min-w-0 flex-1 text-sm leading-relaxed">
                <div className="font-display text-base font-bold">
                  {currentIsCorrect
                    ? 'Tebrikler! Doğru Cevap'
                    : 'Yanlış Cevap — Çözümü İncele'}
                </div>
                <div className="mt-1 font-semibold">
                  Doğru Cevap: {OPTION_LETTERS[currentQuestion.correctIndex]}){' '}
                  {currentQuestion.options[currentQuestion.correctIndex]}
                </div>
                <p className="mt-2 opacity-95">
                  <strong>Detaylı Açıklama: </strong>
                  {currentQuestion.explanationTr}
                </p>
              </div>
            </div>
          </section>
        )}

        {selectionError && !isChecked && (
          <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700">
            Lütfen kontrol etmeden önce A, B, C veya D şıklarından birini seç.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {!isChecked ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheckAnswer}
              style={
                selectedOption !== null
                  ? { backgroundColor: gradeMeta.accentHex }
                  : undefined
              }
              className={`btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-bold sm:w-auto ${
                selectedOption !== null
                  ? 'text-white shadow-sm hover:opacity-95 cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>Cevabı Kontrol Et</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAdvance}
              className="btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 font-display text-base font-bold text-white shadow-sm hover:bg-slate-800 sm:w-auto cursor-pointer"
            >
              <span>
                {safeQNumber >= totalQuestions
                  ? 'Testi Bitir ve Karneyi Gör'
                  : 'Sonraki Soruya Geç'}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </article>


      {/* Bottom link back to unit topic */}
      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => onReturnToUnit(unitId, 'grammar')}
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Ünite Konusuna Dön
        </button>
      </div>
    </div>
  );
}
