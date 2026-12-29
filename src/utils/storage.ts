import type { ModuleId, UnitProgress, UserProgress } from '@/src/types/curriculum';
import { BADGES, MODULES } from './audio';

const STORAGE_KEY = 'ingilizce_akademi_progress_v1';
const LEGACY_STORAGE_KEY = 'ingilizceyolu_progress_v1';

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDefaultProgress(): UserProgress {
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    unlockedBadges: [],
    units: {},
    totalQuizzesPassed: 0,
    totalMatchingWins: 0,
    totalSpeakingDone: 0,
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      window.localStorage.setItem(STORAGE_KEY, raw);
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...getDefaultProgress(),
      ...parsed,
      units: parsed.units || {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage quota or restricted mode
  }
}

export function touchStreak(progress: UserProgress): UserProgress {
  const today = getTodayIso();
  if (progress.lastActiveDate === today) {
    return progress;
  }
  const yesterday = getYesterdayIso();
  const nextStreak = progress.lastActiveDate === yesterday ? progress.streak + 1 : 1;
  return {
    ...progress,
    streak: Math.max(nextStreak, 1),
    lastActiveDate: today,
  };
}

function evaluateNewBadges(progress: UserProgress): { updated: UserProgress; newlyUnlocked: string[] } {
  const unlocked = new Set(progress.unlockedBadges);
  const newlyUnlocked: string[] = [];

  const grant = (id: string) => {
    if (!unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  const totalCompletedModules = Object.values(progress.units).reduce(
    (sum, u) => sum + Object.values(u.completedModules || {}).filter(Boolean).length,
    0
  );

  if (totalCompletedModules >= 1) grant('first-step');
  if (progress.xp >= 100) grant('xp-100');
  if (progress.xp >= 300) grant('xp-300');
  if (progress.xp >= 700) grant('xp-700');
  if (progress.streak >= 3) grant('streak-3');
  if (progress.totalMatchingWins >= 3) grant('matching-pro');
  if (progress.totalQuizzesPassed >= 1) grant('quiz-ace');
  if (progress.totalSpeakingDone >= 2) grant('speaker-brave');

  return {
    updated: { ...progress, unlockedBadges: Array.from(unlocked) },
    newlyUnlocked,
  };
}

export interface CompletionResult {
  nextProgress: UserProgress;
  xpEarned: number;
  newlyUnlockedBadges: string[];
  alreadyCompleted: boolean;
}

export function recordModuleComplete(
  current: UserProgress,
  unitId: string,
  moduleId: ModuleId,
  options?: { quizScore?: number; matchingSeconds?: number; bonusXp?: number }
): CompletionResult {
  const withStreak = touchStreak(current);
  const existingUnit: UnitProgress = withStreak.units[unitId] || {
    completedModules: {},
    learnedVocabIds: [],
  };

  const alreadyCompleted = Boolean(existingUnit.completedModules[moduleId]);
  const modDef = MODULES.find((m) => m.id === moduleId);
  const baseXp = modDef?.xpReward ?? 20;
  // Award full XP first time, modest replay XP on repeat
  const xpEarned = alreadyCompleted ? Math.round(baseXp * 0.25) : baseXp + (options?.bonusXp ?? 0);

  const nextUnit: UnitProgress = {
    ...existingUnit,
    completedModules: {
      ...existingUnit.completedModules,
      [moduleId]: true,
    },
    quizBestScore:
      typeof options?.quizScore === 'number'
        ? Math.max(existingUnit.quizBestScore ?? 0, options.quizScore)
        : existingUnit.quizBestScore,
    matchingBestSeconds:
      typeof options?.matchingSeconds === 'number'
        ? existingUnit.matchingBestSeconds
          ? Math.min(existingUnit.matchingBestSeconds, options.matchingSeconds)
          : options.matchingSeconds
        : existingUnit.matchingBestSeconds,
  };

  const nextBase: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + xpEarned,
    totalQuizzesPassed:
      withStreak.totalQuizzesPassed +
      (moduleId === 'quiz' && (options?.quizScore ?? 0) >= 80 ? 1 : 0),
    totalMatchingWins: withStreak.totalMatchingWins + (moduleId === 'matching' ? 1 : 0),
    totalSpeakingDone: withStreak.totalSpeakingDone + (!alreadyCompleted && moduleId === 'speaking' ? 1 : 0),
    units: {
      ...withStreak.units,
      [unitId]: nextUnit,
    },
  };

  const { updated, newlyUnlocked } = evaluateNewBadges(nextBase);
  const finalUnlocked = new Set(updated.unlockedBadges);
  const extraGranted: string[] = [];
  if (moduleId === 'quiz' && (options?.quizScore ?? 0) === 100 && !finalUnlocked.has('perfect-score')) {
    finalUnlocked.add('perfect-score');
    extraGranted.push('perfect-score');
  }
  const finalProgress: UserProgress =
    extraGranted.length > 0
      ? { ...updated, unlockedBadges: Array.from(finalUnlocked) }
      : updated;
  saveProgress(finalProgress);

  return {
    nextProgress: finalProgress,
    xpEarned,
    newlyUnlockedBadges: [...newlyUnlocked, ...extraGranted],
    alreadyCompleted,
  };
}

export function toggleLearnedVocab(
  current: UserProgress,
  unitId: string,
  vocabId: string
): UserProgress {
  const existingUnit: UnitProgress = current.units[unitId] || {
    completedModules: {},
    learnedVocabIds: [],
  };
  const set = new Set(existingUnit.learnedVocabIds || []);
  if (set.has(vocabId)) {
    set.delete(vocabId);
  } else {
    set.add(vocabId);
  }
  const updated: UserProgress = {
    ...current,
    units: {
      ...current.units,
      [unitId]: {
        ...existingUnit,
        learnedVocabIds: Array.from(set),
      },
    },
  };
  saveProgress(updated);
  return updated;
}

export function getUnitCompletionPercent(progress: UserProgress, unitId: string): number {
  const unit = progress.units[unitId];
  if (!unit) return 0;
  const done = Object.values(unit.completedModules || {}).filter(Boolean).length;
  return Math.round((done / MODULES.length) * 100);
}

export function getGradeCompletionPercent(progress: UserProgress, unitIds: string[]): number {
  if (unitIds.length === 0) return 0;
  const sum = unitIds.reduce((acc, id) => acc + getUnitCompletionPercent(progress, id), 0);
  return Math.round(sum / unitIds.length);
}

export function getLevelInfo(xp: number): { level: number; currentXp: number; neededXp: number; percent: number } {
  const step = 150;
  const level = Math.floor(xp / step) + 1;
  const currentXp = xp % step;
  return {
    level,
    currentXp,
    neededXp: step,
    percent: Math.round((currentXp / step) * 100),
  };
}

export function getBadgeById(id: string) {
  return BADGES.find((b) => b.id === id);
}

export function resetAllProgress(): UserProgress {
  const clean = getDefaultProgress();
  saveProgress(clean);
  return clean;
}

export interface GameBonusResult {
  nextProgress: UserProgress;
  xpEarned: number;
  newlyUnlockedBadges: string[];
}

export function recordGameBonus(current: UserProgress, xpDelta: number): GameBonusResult {
  const safeXp = Math.max(0, Math.round(xpDelta));
  const withStreak = touchStreak(current);
  const nextBase: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + safeXp,
  };
  const { updated, newlyUnlocked } = evaluateNewBadges(nextBase);
  saveProgress(updated);
  return {
    nextProgress: updated,
    xpEarned: safeXp,
    newlyUnlockedBadges: newlyUnlocked,
  };
}

/**
 * Unlocks one or more custom badge IDs immediately and persists progress.
 */
export function grantBadges(
  current: UserProgress,
  badgeIds: string[],
  xpBonus = 0
): { nextProgress: UserProgress; newlyUnlocked: string[] } {
  const withStreak = xpBonus > 0 ? touchStreak(current) : current;
  const set = new Set(withStreak.unlockedBadges);
  const newlyUnlocked: string[] = [];
  for (const id of badgeIds) {
    if (!set.has(id)) {
      set.add(id);
      newlyUnlocked.push(id);
    }
  }
  const nextBase: UserProgress = {
    ...withStreak,
    xp: withStreak.xp + Math.max(0, Math.round(xpBonus)),
    unlockedBadges: Array.from(set),
  };
  const { updated, newlyUnlocked: autoUnlocked } = evaluateNewBadges(nextBase);
  saveProgress(updated);
  return {
    nextProgress: updated,
    newlyUnlocked: [...newlyUnlocked, ...autoUnlocked],
  };
}

/**
 * Touches daily streak when the student solves a question and checks streak-3 badge.
 */
export function recordDailyActivity(current: UserProgress): {
  nextProgress: UserProgress;
  newlyUnlocked: string[];
} {
  const withStreak = touchStreak(current);
  const { updated, newlyUnlocked } = evaluateNewBadges(withStreak);
  if (
    updated.streak !== current.streak ||
    updated.lastActiveDate !== current.lastActiveDate ||
    newlyUnlocked.length > 0
  ) {
    saveProgress(updated);
  }
  return { nextProgress: updated, newlyUnlocked };
}

