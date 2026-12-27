const HIGH_SCORES_KEY = 'ingilizceakademi_game_highscores_v1';

export type GameScoreMap = Record<string, number>;

export function loadGameHighScores(): GameScoreMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(HIGH_SCORES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: GameScoreMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        clean[k] = Math.round(v);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function getGameHighScore(gameId: string): number {
  const scores = loadGameHighScores();
  return scores[gameId] ?? 0;
}

export function recordGameHighScore(
  gameId: string,
  score: number
): { bestScore: number; isNewRecord: boolean } {
  const safeScore = Math.max(0, Math.round(score));
  const scores = loadGameHighScores();
  const prevBest = scores[gameId] ?? 0;
  const isNewRecord = safeScore > prevBest;
  const bestScore = isNewRecord ? safeScore : prevBest;

  if (isNewRecord && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        HIGH_SCORES_KEY,
        JSON.stringify({ ...scores, [gameId]: bestScore })
      );
    } catch {
      // ignore storage errors
    }
  }

  return { bestScore, isNewRecord };
}
