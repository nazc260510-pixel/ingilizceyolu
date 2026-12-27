import type { UnitQuizQuestion } from '@/src/data/unitQuizData';
import type { GradeLevel, UserProgress } from '@/src/types/curriculum';
import { MODULES } from '@/src/utils/audio';

const ANALYTICS_STORAGE_KEY = 'ingilizceakademi_analytics_v1';

export interface MistakeEntry {
  id: string; // matches question.id
  grade: GradeLevel;
  unitNumber: number;
  questionNumber?: number;
  topic: string;
  badge?: string;
  format: UnitQuizQuestion['format'];
  question: string;
  options: string[];
  correctIndex: number;
  userPickedIndex: number;
  explanationTr: string;
  dialogueLines?: UnitQuizQuestion['dialogueLines'];
  passage?: UnitQuizQuestion['passage'];
  invitation?: UnitQuizQuestion['invitation'];
  chatMessages?: UnitQuizQuestion['chatMessages'];
  table?: UnitQuizQuestion['table'];
  timestamp: number;
}

export interface TopicStat {
  topic: string;
  correct: number;
  wrong: number;
  lastUpdated: number;
}

export interface LearningStats {
  totalSolved: number;
  totalCorrect: number;
  totalWrong: number;
  mistakesResolvedCount: number;
  lgsMocksCompleted: number;
  perfectScoresCount: number;
  mistakes: MistakeEntry[];
  topicStats: Record<string, TopicStat>;
}

export function getDefaultLearningStats(): LearningStats {
  return {
    totalSolved: 0,
    totalCorrect: 0,
    totalWrong: 0,
    mistakesResolvedCount: 0,
    lgsMocksCompleted: 0,
    perfectScoresCount: 0,
    mistakes: [],
    topicStats: {},
  };
}

export function loadLearningStats(): LearningStats {
  if (typeof window === 'undefined') return getDefaultLearningStats();
  try {
    const raw = window.localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (!raw) return getDefaultLearningStats();
    const parsed = JSON.parse(raw) as Partial<LearningStats>;
    return {
      totalSolved: typeof parsed.totalSolved === 'number' ? parsed.totalSolved : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      totalWrong: typeof parsed.totalWrong === 'number' ? parsed.totalWrong : 0,
      mistakesResolvedCount:
        typeof parsed.mistakesResolvedCount === 'number' ? parsed.mistakesResolvedCount : 0,
      lgsMocksCompleted:
        typeof parsed.lgsMocksCompleted === 'number' ? parsed.lgsMocksCompleted : 0,
      perfectScoresCount:
        typeof parsed.perfectScoresCount === 'number' ? parsed.perfectScoresCount : 0,
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      topicStats: parsed.topicStats && typeof parsed.topicStats === 'object' ? parsed.topicStats : {},
    };
  } catch {
    return getDefaultLearningStats();
  }
}

export function saveLearningStats(stats: LearningStats): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
}

export function recordQuestionAttempt(
  current: LearningStats,
  question: UnitQuizQuestion,
  grade: GradeLevel,
  unitNumber: number,
  pickedIndex: number,
  questionNumber?: number
): LearningStats {
  const isCorrect = pickedIndex === question.correctIndex;
  const topicKey = (question.topic || 'Genel Değerlendirme').trim();
  const now = Date.now();

  const existingTopic = current.topicStats[topicKey] || {
    topic: topicKey,
    correct: 0,
    wrong: 0,
    lastUpdated: now,
  };

  const nextTopicStats: Record<string, TopicStat> = {
    ...current.topicStats,
    [topicKey]: {
      ...existingTopic,
      correct: existingTopic.correct + (isCorrect ? 1 : 0),
      wrong: existingTopic.wrong + (isCorrect ? 0 : 1),
      lastUpdated: now,
    },
  };

  let nextMistakes = current.mistakes;
  if (!isCorrect) {
    const entry: MistakeEntry = {
      id: question.id,
      grade,
      unitNumber,
      questionNumber,
      topic: topicKey,
      badge: question.badge,
      format: question.format,
      question: question.question,
      options: question.options,
      correctIndex: question.correctIndex,
      userPickedIndex: pickedIndex,
      explanationTr: question.explanationTr,
      dialogueLines: question.dialogueLines,
      passage: question.passage,
      invitation: question.invitation,
      chatMessages: question.chatMessages,
      table: question.table,
      timestamp: now,
    };
    const filtered = current.mistakes.filter((m) => m.id !== question.id);
    nextMistakes = [entry, ...filtered];
  } else {
    // If answered correctly in a test retry, keep existing notebook until explicitly resolved or update if desired
    nextMistakes = current.mistakes;
  }

  const next: LearningStats = {
    ...current,
    totalSolved: current.totalSolved + 1,
    totalCorrect: current.totalCorrect + (isCorrect ? 1 : 0),
    totalWrong: current.totalWrong + (isCorrect ? 0 : 1),
    mistakes: nextMistakes,
    topicStats: nextTopicStats,
  };

  saveLearningStats(next);
  return next;
}

export function resolveMistake(current: LearningStats, questionId: string): LearningStats {
  const existed = current.mistakes.some((m) => m.id === questionId);
  const next: LearningStats = {
    ...current,
    mistakesResolvedCount: current.mistakesResolvedCount + (existed ? 1 : 0),
    mistakes: current.mistakes.filter((m) => m.id !== questionId),
  };
  saveLearningStats(next);
  return next;
}

export function recordLgsMockComplete(
  current: LearningStats,
  isPerfectScore: boolean
): LearningStats {
  const next: LearningStats = {
    ...current,
    lgsMocksCompleted: current.lgsMocksCompleted + 1,
    perfectScoresCount: current.perfectScoresCount + (isPerfectScore ? 1 : 0),
  };
  saveLearningStats(next);
  return next;
}

export function recordPerfectScore(current: LearningStats): LearningStats {
  const next: LearningStats = {
    ...current,
    perfectScoresCount: current.perfectScoresCount + 1,
  };
  saveLearningStats(next);
  return next;
}

export function clearAllMistakes(current: LearningStats): LearningStats {
  const next: LearningStats = {
    ...current,
    mistakes: [],
  };
  saveLearningStats(next);
  return next;
}

export function resetLearningStats(): LearningStats {
  const clean = getDefaultLearningStats();
  saveLearningStats(clean);
  return clean;
}

export function getOverallGoalPercent(progress: UserProgress, totalUnitsCount: number): number {
  const totalModules = Math.max(1, totalUnitsCount * MODULES.length);
  const completedModules = Object.values(progress.units).reduce(
    (sum, u) => sum + Object.values(u.completedModules || {}).filter(Boolean).length,
    0
  );
  const pct = Math.round((completedModules / totalModules) * 100);
  return Math.min(100, Math.max(0, pct));
}

export function getTotalCompletedModules(progress: UserProgress): number {
  return Object.values(progress.units).reduce(
    (sum, u) => sum + Object.values(u.completedModules || {}).filter(Boolean).length,
    0
  );
}
