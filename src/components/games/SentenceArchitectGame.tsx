import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Loader2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getUnitContent, getUnitsByGrade } from '@/src/data/curriculumData';
import type { UnitContent, UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';
import { recordGameHighScore } from './gameHighScores';

interface SentenceArchitectGameProps {
  unit: UnitMeta;
  content: UnitContent;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

interface ArchitectItem {
  id: string;
  promptTr: string;
  correctSentence: string;
  targetWords: string[];
  pool: { uid: string; word: string }[];
}

const TOTAL_ROUNDS = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeSentence(words: string[]): string {
  return words
    .join(' ')
    .toLowerCase()
    .replace(/[.,!?;:"'“”‘’()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanTokenize(sentence: string): string[] {
  return sentence
    .trim()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
}

function collectFromContent(source: UnitContent, prefix: string) {
  const items: { id: string; promptTr: string; sentence: string; words?: string[] }[] = [];

  for (const s of source.writing?.scramble || []) {
    if (s.correctSentence && s.promptTr) {
      items.push({
        id: `${prefix}-sc-${s.id}`,
        promptTr: s.promptTr,
        sentence: s.correctSentence,
        words: s.words,
      });
    }
  }
  for (const sp of source.speaking || []) {
    if (sp.sentence && sp.translationTr) {
      items.push({
        id: `${prefix}-sp-${sp.id}`,
        promptTr: sp.translationTr,
        sentence: sp.sentence,
      });
    }
  }
  for (const rule of source.grammar?.rules || []) {
    for (const ex of rule.examples || []) {
      if (ex.en && ex.tr) {
        items.push({
          id: `${prefix}-gr-${items.length}`,
          promptTr: ex.tr,
          sentence: ex.en,
        });
      }
    }
  }
  for (const v of source.vocabulary || []) {
    if (v.exampleEn && v.exampleTr) {
      items.push({
        id: `${prefix}-vc-${v.id}`,
        promptTr: v.exampleTr,
        sentence: v.exampleEn,
      });
    }
  }

  return items;
}

function buildArchitectRounds(unit: UnitMeta, content: UnitContent): ArchitectItem[] {
  const seen = new Set<string>();
  const valid: { id: string; promptTr: string; sentence: string; words?: string[] }[] = [];

  const pushUnique = (list: ReturnType<typeof collectFromContent>) => {
    for (const entry of list) {
      const words = cleanTokenize(entry.sentence);
      if (words.length < 3 || words.length > 9) continue;
      const key = normalizeSentence(words);
      if (seen.has(key)) continue;
      seen.add(key);
      valid.push(entry);
    }
  };

  pushUnique(collectFromContent(content, unit.id));

  if (valid.length < TOTAL_ROUNDS) {
    for (const sibling of getUnitsByGrade(unit.grade)) {
      if (sibling.id === unit.id) continue;
      const sibContent = getUnitContent(sibling.id);
      if (sibContent) pushUnique(collectFromContent(sibContent, sibling.id));
      if (valid.length >= 16) break;
    }
  }

  const chosen = shuffle(valid).slice(0, TOTAL_ROUNDS);
  return chosen.map((entry, idx) => {
    const targetWords = cleanTokenize(entry.sentence);
    const poolBase = entry.words && entry.words.length === targetWords.length ? entry.words : targetWords;
    let shuffled = shuffle(poolBase.map((word, wIdx) => ({ uid: `${entry.id}-${idx}-${wIdx}`, word })));
    if (
      shuffled.length > 1 &&
      normalizeSentence(shuffled.map((x) => x.word)) === normalizeSentence(targetWords)
    ) {
      shuffled = [...shuffled.slice(1), shuffled[0]];
    }
    return {
      id: entry.id,
      promptTr: entry.promptTr,
      correctSentence: entry.sentence,
      targetWords,
      pool: shuffled,
    };
  });
}

export function SentenceArchitectGame({
  unit,
  content,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: SentenceArchitectGameProps) {
  const [seed, setSeed] = useState(0);
  const rounds = useMemo(() => buildArchitectRounds(unit, content), [unit, content, seed]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [selected, setSelected] = useState<{ uid: string; word: string }[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hintsUsedInRound, setHintsUsedInRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recordInfo, setRecordInfo] = useState<{ bestScore: number; isNewRecord: boolean }>({
    bestScore: 0,
    isNewRecord: false,
  });

  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const awardedRef = useRef(false);
  const current = rounds[roundIdx];

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const playSentenceAudio = (sentence: string) => {
    speakEnglish(
      sentence,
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

  const usedIds = useMemo(() => new Set(selected.map((s) => s.uid)), [selected]);
  const availableWords = useMemo(
    () => (current ? current.pool.filter((p) => !usedIds.has(p.uid)) : []),
    [current, usedIds]
  );

  const handlePlaceWord = (item: { uid: string; word: string }) => {
    if (status === 'correct') return;
    if (status === 'wrong') setStatus('idle');
    setSelected((prev) => [...prev, item]);
  };

  const handleRemoveWord = (uid: string) => {
    if (status === 'correct') return;
    if (status === 'wrong') setStatus('idle');
    setSelected((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleHint = () => {
    if (!current || status === 'correct') return;
    // Find first index where selected doesn't match target word
    let mismatchIdx = 0;
    while (
      mismatchIdx < selected.length &&
      mismatchIdx < current.targetWords.length &&
      normalizeSentence([selected[mismatchIdx].word]) ===
        normalizeSentence([current.targetWords[mismatchIdx]])
    ) {
      mismatchIdx += 1;
    }

    if (mismatchIdx >= current.targetWords.length) return;

    const keptPrefix = selected.slice(0, mismatchIdx);
    const keptIds = new Set(keptPrefix.map((k) => k.uid));
    const neededNorm = normalizeSentence([current.targetWords[mismatchIdx]]);
    const nextToken = current.pool.find(
      (p) => !keptIds.has(p.uid) && normalizeSentence([p.word]) === neededNorm
    );
    if (!nextToken) return;

    setSelected([...keptPrefix, nextToken]);
    setHintsUsedInRound((h) => h + 1);
    setStatus('idle');
  };

  const handleCheck = () => {
    if (!current || selected.length === 0) return;
    const isRight =
      normalizeSentence(selected.map((s) => s.word)) === normalizeSentence(current.targetWords);

    if (isRight) {
      const gained = Math.max(40, 100 - hintsUsedInRound * 20);
      setScore((s) => s + gained);
      setCorrectCount((c) => c + 1);
      setStatus('correct');
      playTone('correct');
      playSentenceAudio(current.correctSentence);
    } else {
      setStatus('wrong');
      playTone('wrong');
    }
  };

  const handleNext = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    if (roundIdx + 1 >= rounds.length) {
      const finalScore = score;
      const rec = recordGameHighScore('architect', finalScore);
      setRecordInfo(rec);
      setFinished(true);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(Math.max(20, Math.round(finalScore / 10)));
      }
      if (correctCount >= 3) {
        onCelebrate();
      }
      playTone('complete');
      return;
    }

    setRoundIdx((i) => i + 1);
    setSelected([]);
    setHintsUsedInRound(0);
    setStatus('idle');
  };

  const handleRestart = () => {
    stopSpeaking();
    setIsAudioLoading(false);
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setRoundIdx(0);
    setSelected([]);
    setHintsUsedInRound(0);
    setStatus('idle');
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
  };

  if (rounds.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          Bu ünite için cümle verisi bulunamadı. Lütfen başka bir ünite seç.
        </p>
        <button
          type="button"
          onClick={onBackToHub}
          className="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Oyunlara Dön
        </button>
      </div>
    );
  }

  if (finished) {
    const stars: 1 | 2 | 3 =
      score >= 420 ? 3 : score >= 280 ? 2 : 1;
    return (
      <GameSummaryModal
        gameTitle="Sentence Architect · Cümle Mimarı"
        subtitle={`${unit.grade}. Sınıf · Unit ${unit.unitNumber}: ${unit.title} / ${unit.titleTr}`}
        stars={stars}
        score={score}
        xpEarned={Math.max(20, Math.round(score / 10))}
        bestScore={recordInfo.bestScore}
        isNewRecord={recordInfo.isNewRecord}
        stats={[
          { label: 'Doğru Cümle', value: `${correctCount} / ${rounds.length}` },
          { label: 'En Yüksek', value: String(recordInfo.bestScore) },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  const progressPct = Math.round(((roundIdx + (status === 'correct' ? 1 : 0)) / rounds.length) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      {/* HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3 text-xs font-bold text-slate-700 sm:text-sm">
          <span className="rounded-lg bg-violet-100 px-2.5 py-1 text-violet-800 tabular-nums">
            Cümle {roundIdx + 1} / {rounds.length}
          </span>
          <span className="tabular-nums text-slate-600">
            Doğru: <strong className="text-slate-900">{correctCount}</strong>
          </span>
        </div>
        <div className="font-display text-base font-bold text-violet-700 tabular-nums">
          {score} puan
        </div>
      </div>

      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-violet-600 transition-all duration-300"
          style={{ width: `${Math.max(8, progressPct)}%` }}
        />
      </div>

      {/* Main Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="text-xs font-bold uppercase tracking-wider text-violet-700">
          Türkçe Anlamı İpucu
        </div>
        <h2 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 sm:text-2xl">
          “{current.promptTr}”
        </h2>
        <p className="mt-1.5 text-xs text-slate-500">
          Aşağıdaki İngilizce kelimelere sırayla dokunarak doğru cümleyi kur.
        </p>

        {/* Construction zone */}
        <div
          className={`mt-5 min-h-[88px] rounded-2xl border-2 border-dashed p-3.5 transition-colors ${
            status === 'correct'
              ? 'border-emerald-400 bg-emerald-50/80'
              : status === 'wrong'
              ? 'border-rose-400 bg-rose-50/80'
              : 'border-violet-200 bg-violet-50/40'
          }`}
        >
          {selected.length === 0 ? (
            <div className="flex h-14 items-center justify-center text-xs font-semibold text-slate-400 sm:text-sm">
              Kelimelere dokunarak cümleni burada oluştur...
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selected.map((item) => (
                <button
                  key={item.uid}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => handleRemoveWord(item.uid)}
                  className={`btn-tactile rounded-xl border-2 px-3.5 py-2 text-sm font-bold shadow-xs transition-all sm:text-base ${
                    status === 'correct'
                      ? 'border-emerald-500 bg-emerald-600 text-white cursor-default'
                      : status === 'wrong'
                      ? 'border-rose-400 bg-white text-rose-800 hover:bg-rose-50 cursor-pointer'
                      : 'border-violet-600 bg-violet-600 text-white hover:bg-violet-700 cursor-pointer'
                  }`}
                >
                  {item.word}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Word Pool */}
        <div className="mt-5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Kelime Havuzu
          </div>
          <div className="flex min-h-[54px] flex-wrap gap-2">
            {availableWords.map((item) => (
              <button
                key={item.uid}
                type="button"
                onClick={() => handlePlaceWord(item)}
                className="btn-tactile rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:border-violet-400 hover:bg-violet-50 cursor-pointer sm:text-base"
              >
                {item.word}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {status === 'correct' && (
          <div className="animate-fade-up mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <div className="font-bold">Harika! Doğru Cümle:</div>
                <div className="font-display text-base font-bold text-emerald-900">
                  {current.correctSentence}
                </div>
              </div>
            </div>
            <button
              type="button"
              disabled={isAudioLoading}
              onClick={() => playSentenceAudio(current.correctSentence)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 disabled:opacity-75 cursor-pointer"
            >
              {isAudioLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Hazırlanıyor...</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span>Dinle</span>
                </>
              )}
            </button>
          </div>
        )}

        {status === 'wrong' && (
          <div className="animate-fade-up mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-950">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <div className="font-bold">Sıralama tam doğru olmadı.</div>
              <p className="mt-0.5 text-xs text-rose-800">
                Kelimelere dokunup çıkarabilir veya “İpucu” butonunu kullanabilirsin.
              </p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={status === 'correct'}
              onClick={handleHint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer sm:text-sm"
            >
              <Lightbulb className="h-4 w-4 text-amber-600" />
              <span>İpucu</span>
            </button>
            <button
              type="button"
              disabled={selected.length === 0 || status === 'correct'}
              onClick={() => {
                setSelected([]);
                setStatus('idle');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Temizle</span>
            </button>
          </div>

          {status !== 'correct' ? (
            <button
              type="button"
              disabled={availableWords.length > 0}
              onClick={handleCheck}
              className={`btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors ${
                availableWords.length === 0
                  ? 'bg-violet-600 hover:bg-violet-700 cursor-pointer'
                  : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Kontrol Et</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-slate-800 cursor-pointer"
            >
              <span>{roundIdx + 1 >= rounds.length ? 'Sonucu Gör' : 'Sonraki Cümle'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
