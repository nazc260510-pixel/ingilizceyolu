import type { BadgeDefinition, ModuleDefinition } from '@/src/types/curriculum';

export const MODULES: ModuleDefinition[] = [
  {
    id: 'grammar',
    number: 1,
    label: 'Konu Anlatımı',
    shortLabel: 'Konu',
    xpReward: 20,
    description: 'Renkli kural kutuları, cümle formülleri ve açıklamalı diyaloglar.',
  },
  {
    id: 'vocabulary',
    number: 2,
    label: 'Kelime & Kartlar',
    shortLabel: 'Kelime',
    xpReward: 25,
    description: '3D dönen sesli bilgi kartları ve indirilebilir kelime tablosu.',
  },
  {
    id: 'matching',
    number: 3,
    label: 'Eşleştirme Oyunu',
    shortLabel: 'Eşleştirme',
    xpReward: 30,
    description: 'İngilizce kelimeleri Türkçe anlamlarıyla hızlıca eşleştir.',
  },
  {
    id: 'fillInBlanks',
    number: 4,
    label: 'Boşluk Doldurma',
    shortLabel: 'Boşluk',
    xpReward: 30,
    description: 'Cümlelerde eksik bırakılan yapıları sürükle veya tıkla.',
  },
  {
    id: 'listening',
    number: 5,
    label: 'Dinleme',
    shortLabel: 'Dinleme',
    xpReward: 35,
    description: 'İngilizce metni dinle, soruları yanıtla ve cümle sırasını kur.',
  },
  {
    id: 'speaking',
    number: 6,
    label: 'Konuşma',
    shortLabel: 'Konuşma',
    xpReward: 35,
    description: 'Dinle, sesli tekrar et ve telaffuz doğruluk skorunu gör.',
  },
  {
    id: 'reading',
    number: 7,
    label: 'Okuma',
    shortLabel: 'Okuma',
    xpReward: 35,
    description: 'Kelime ipuçlu okuma parçası ve anlama soruları.',
  },
  {
    id: 'writing',
    number: 8,
    label: 'Yazma',
    shortLabel: 'Yazma',
    xpReward: 40,
    description: 'Karışık kelimelerden cümle kur ve Türkçe cümleyi çevir.',
  },
  {
    id: 'quiz',
    number: 9,
    label: 'Ünite Testi',
    shortLabel: 'Test',
    xpReward: 50,
    description: 'Anında çözümlü, puanlı ünite değerlendirme testi.',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: 'İlk Adım',
    description: 'İlk testini veya öğrenme etkinliğini tamamladın.',
    accent: 'emerald',
    icon: 'star',
  },
  {
    id: 'perfect-score',
    title: 'Tam İsabet',
    description: 'Herhangi bir testte 10/10 yaparak tam başarı sağladın.',
    accent: 'amber',
    icon: 'trophy',
  },
  {
    id: 'mistake-hunter',
    title: 'Hata Avcısı',
    description: 'Hata Defterim’deki 5 soruyu doğru çözerek temizledin.',
    accent: 'rose',
    icon: 'target',
  },
  {
    id: 'lgs-candidate',
    title: 'LGS Adayı',
    description: 'Bir LGS Mini Deneme Sınavını başarıyla tamamladın.',
    accent: 'indigo',
    icon: 'award',
  },
  {
    id: 'streak-3',
    title: 'İstikrarlı Öğrenci',
    description: '3 gün üst üste siteye girip soru çözdün.',
    accent: 'orange',
    icon: 'flame',
  },
  {
    id: 'xp-100',
    title: 'Hızlı Başlangıç',
    description: 'Toplam 100 XP puanına ulaştın.',
    xpThreshold: 100,
    accent: 'sky',
    icon: 'zap',
  },
  {
    id: 'xp-300',
    title: 'Kelime Avcısı',
    description: 'Toplam 300 XP puanına ulaştın.',
    xpThreshold: 300,
    accent: 'indigo',
    icon: 'book',
  },
  {
    id: 'xp-700',
    title: 'İngilizce Ustası',
    description: 'Toplam 700 XP puanına ulaştın.',
    xpThreshold: 700,
    accent: 'amber',
    icon: 'trophy',
  },
  {
    id: 'matching-pro',
    title: 'Eşleştirme Şampiyonu',
    description: '3 farklı eşleştirme oyununu bitirdin.',
    accent: 'teal',
    icon: 'target',
  },
  {
    id: 'quiz-ace',
    title: 'Sınav Yıldızı',
    description: 'Bir ünite testinden %80 ve üzeri aldın.',
    accent: 'rose',
    icon: 'award',
  },
  {
    id: 'speaker-brave',
    title: 'Cesur Konuşmacı',
    description: '2 konuşma pratiği modülünü tamamladın.',
    accent: 'emerald',
    icon: 'mic',
  },
];

// ──────────────────────────────────────────────────────────────────────────
// Quota-Free MP3 Human Voice Engine (fetch + Blob URL + Single Global Audio)
// - ZERO window.speechSynthesis, ZERO @google/genai, ZERO API keys, ZERO 429
// - Grades 2-4: "Joanna" (en-US) | Grades 5-8: "Amy" (en-GB)
// - Dialogues (A:/B: or Name:): strips labels, alternates "Joanna" & "Matthew"
// - Punctuation + 180-char chunking, Map Blob URL cache, background prefetch
// ──────────────────────────────────────────────────────────────────────────

export const LISTENING_NORMAL_RATE = 1.0 as const;
export const LISTENING_SLOW_RATE = 0.75 as const;
export const DEFAULT_TTS_RATE = 1.0 as const;

const NEURAL_TTS_PROXY_ENDPOINT = '/api/neural-tts';
const MAX_TTS_CHUNK_LENGTH = 180;

const NON_SPEAKER_LABELS = new Set([
  'note',
  'tip',
  'example',
  'hint',
  'rule',
  'warning',
  'http',
  'https',
  'title',
  'vocabulary',
  'grammar',
  'dialogue',
  'question',
  'answer',
  'summary',
  'task',
  'step',
  'part',
  'unit',
  'lesson',
  'clock',
  'time',
]);

export type NeuralVoiceName = 'Joanna' | 'Amy' | 'Matthew';

export interface TtsSegment {
  voice: NeuralVoiceName;
  text: string;
}

export interface SpeakOptions {
  grade?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  onLoadingChange?: (loading: boolean) => void;
  onError?: (message: string) => void;
  onCached?: (fromCache: boolean) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

// Single global HTMLAudioElement shared across all buttons (iPhone Safari safe)
const ttsPlayer: HTMLAudioElement | null = typeof window !== 'undefined' ? new Audio() : null;
if (ttsPlayer) {
  ttsPlayer.preload = 'auto';
  ttsPlayer.setAttribute('playsinline', '');
}

// In-memory Blob URL cache keyed by `${voice}:${chunkText}` for zero-wait repeat playback
const ttsBlobUrlCache = new Map<string, string>();
let activeSpeechGrade: 2 | 3 | 4 | 5 | 6 | 7 | 8 = 5;
let activePlaybackToken = 0;
let activeRate: number = DEFAULT_TTS_RATE;
let activeAbortController: AbortController | null = null;
let activeSegments: TtsSegment[] = [];
let activeSegmentWeights: number[] = [];
let activeTotalWeight = 0;
let activeEndCallback: (() => void) | null = null;
let activeStartCallback: (() => void) | null = null;
let activeTimeUpdateCallback: ((currentTime: number, duration: number) => void) | null = null;
let activeLoadingCallback: ((loading: boolean) => void) | null = null;
let activeErrorCallback: ((message: string) => void) | null = null;
let activeTimeTimer: number | null = null;

function resolvePlaybackRate(requestedRate: number | undefined, grade: number): number {
  if (requestedRate === undefined || !Number.isFinite(requestedRate)) {
    return grade <= 4 ? 0.92 : LISTENING_NORMAL_RATE;
  }
  if (requestedRate === 1.0) {
    return grade <= 4 ? 0.92 : 1.0;
  }
  return Math.max(0.5, Math.min(1.5, requestedRate));
}

export function setActiveSpeechGrade(grade: 2 | 3 | 4 | 5 | 6 | 7 | 8): void {
  activeSpeechGrade = grade;
}

function getSegmentCacheKey(segment: TtsSegment): string {
  return `${segment.voice}:${segment.text.trim()}`;
}

export function getTtsCacheKey(text: string, grade: number): string {
  const bucket = grade <= 4 ? 'elem' : 'mid';
  return `${bucket}:${text.trim()}`;
}

export function isTtsCached(text: string, grade: number = activeSpeechGrade): boolean {
  const segments = buildTtsSegments(text, grade);
  if (segments.length === 0) return false;
  return segments.every((seg) => ttsBlobUrlCache.has(getSegmentCacheKey(seg)));
}

/**
 * Strips parenthetical Turkish translations "( ... )" and normalizes "a.m." / "p.m."
 * to "A M" / "P M" before speaking while keeping displayed UI text unchanged
 * and preserving newlines for dialogue detection.
 */
export function cleanTextForTts(rawText: string): string {
  return rawText
    .replace(/\([^)]*\)/g, ' ')
    .replace(/(\d)\s*(?=(?:a|p)\s*\.\s*m\.?(?![A-Za-z0-9]))/gi, '$1 ')
    .replace(/(?<![A-Za-z])([ap])\s*\.\s*m\.?(?![A-Za-z0-9])/gi, (_, letter: string) =>
      letter.toLowerCase() === 'a' ? 'A M' : 'P M'
    )
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitLongTextIntoChunks(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const sentences = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [normalized];
  const chunks: string[] = [];

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    if (trimmed.length <= MAX_TTS_CHUNK_LENGTH) {
      chunks.push(trimmed);
      continue;
    }

    const words = trimmed.split(/\s+/);
    let buffer = '';
    for (const word of words) {
      if (!word) continue;
      if (word.length > MAX_TTS_CHUNK_LENGTH) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        for (let i = 0; i < word.length; i += MAX_TTS_CHUNK_LENGTH) {
          chunks.push(word.slice(i, i + MAX_TTS_CHUNK_LENGTH));
        }
        continue;
      }

      const candidate = buffer ? `${buffer} ${word}` : word;
      if (candidate.length <= MAX_TTS_CHUNK_LENGTH) {
        buffer = candidate;
      } else {
        if (buffer) chunks.push(buffer);
        buffer = word;
      }
    }
    if (buffer) chunks.push(buffer);
  }

  return chunks;
}

export function splitTextIntoTtsChunks(rawText: string): string[] {
  return splitLongTextIntoChunks(cleanTextForTts(rawText));
}

/**
 * Builds ordered { voice, text } MP3 segments:
 * - Dialogue (2+ speakers like "A: / B:" or "Ali: / Tom:"): strips labels,
 *   alternates speaker 1 = "Joanna" and speaker 2 = "Matthew".
 * - Monologue: Grades 2-4 use "Joanna" (en-US), Grades 5-8 use "Amy" (en-GB).
 * - Splits on '.', '?', '!' and >180-char word boundaries.
 */
export function buildTtsSegments(rawText: string, grade: number = activeSpeechGrade): TtsSegment[] {
  const cleaned = cleanTextForTts(rawText);
  if (!cleaned) return [];

  let lines = cleaned
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    const inlineSplit = cleaned
      .replace(/\s+(?=[A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü0-9' -]{0,16}:\s+)/g, '\n')
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (inlineSplit.length >= 2) {
      lines = inlineSplit;
    }
  }

  const turnRegex = /^([A-Za-zÇĞİÖŞÜçğıöşü][A-Za-zÇĞİÖŞÜçğıöşü0-9' -]{0,18}):\s+(.+)$/;
  const parsedTurns: Array<{ speaker: string; text: string }> = [];
  const speakerOrder: string[] = [];

  for (const line of lines) {
    const match = line.match(turnRegex);
    if (!match) continue;
    const label = match[1].replace(/\s+/g, ' ').trim();
    const spoken = match[2].trim();
    if (!spoken || NON_SPEAKER_LABELS.has(label.toLowerCase())) continue;
    if (!speakerOrder.includes(label)) {
      speakerOrder.push(label);
    }
    parsedTurns.push({ speaker: label, text: spoken });
  }

  if (parsedTurns.length >= 2 && speakerOrder.length >= 2) {
    const segments: TtsSegment[] = [];
    for (const turn of parsedTurns) {
      const idx = speakerOrder.indexOf(turn.speaker);
      const voice: NeuralVoiceName = idx % 2 === 0 ? 'Joanna' : 'Matthew';
      for (const chunk of splitLongTextIntoChunks(turn.text)) {
        segments.push({ voice, text: chunk });
      }
    }
    return segments;
  }

  const voice: NeuralVoiceName = grade <= 4 ? 'Joanna' : 'Amy';
  return splitLongTextIntoChunks(cleaned).map((chunk) => ({ voice, text: chunk }));
}

function buildTtsRequestUrl(segment: TtsSegment): string {
  return `${NEURAL_TTS_PROXY_ENDPOINT}?voice=${encodeURIComponent(segment.voice)}&text=${encodeURIComponent(segment.text)}`;
}

async function fetchSegmentBlobUrl(
  segment: TtsSegment,
  signal?: AbortSignal
): Promise<string> {
  const key = getSegmentCacheKey(segment);
  const cached = ttsBlobUrlCache.get(key);
  if (cached) return cached;

  const response = await fetch(buildTtsRequestUrl(segment), { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const blob = await response.blob();
  if (blob.size === 0) {
    throw new Error('Boş ses yanıtı');
  }

  const objectUrl = URL.createObjectURL(blob);
  ttsBlobUrlCache.set(key, objectUrl);
  return objectUrl;
}

function prefetchRemainingSegments(token: number, startIdx: number): void {
  const remaining = activeSegments.slice(startIdx + 1);
  if (remaining.length === 0) return;

  // Fetch upcoming chunks sequentially in background without blocking current audio
  (async () => {
    for (const seg of remaining) {
      if (token !== activePlaybackToken) return;
      if (ttsBlobUrlCache.has(getSegmentCacheKey(seg))) continue;
      try {
        await fetchSegmentBlobUrl(seg);
      } catch {
        // Active playback will handle retry/error when reaching this segment
      }
    }
  })();
}

function clearProgressTimer(): void {
  if (activeTimeTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(activeTimeTimer);
    activeTimeTimer = null;
  }
}

export function setActivePlaybackRate(rate: number): void {
  const resolved = resolvePlaybackRate(rate, activeSpeechGrade);
  activeRate = resolved;
  if (ttsPlayer) {
    ttsPlayer.playbackRate = resolved;
  }
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  clearProgressTimer();

  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }

  activeSegments = [];
  activeSegmentWeights = [];
  activeTotalWeight = 0;
  activeStartCallback = null;
  activeTimeUpdateCallback = null;
  activeErrorCallback = null;
  const loadingCb = activeLoadingCallback;
  activeLoadingCallback = null;
  loadingCb?.(false);

  if (ttsPlayer) {
    ttsPlayer.onplay = null;
    ttsPlayer.onloadedmetadata = null;
    ttsPlayer.ontimeupdate = null;
    ttsPlayer.onended = null;
    ttsPlayer.onerror = null;
    try {
      ttsPlayer.pause();
      ttsPlayer.currentTime = 0;
    } catch {
      // Ignore if media isn't ready
    }
  }

  if (activeEndCallback) {
    const cb = activeEndCallback;
    activeEndCallback = null;
    cb();
  }
}

function finishPlayback(token: number): void {
  if (token !== activePlaybackToken) return;
  clearProgressTimer();
  activeAbortController = null;
  activeSegments = [];
  activeSegmentWeights = [];
  activeTotalWeight = 0;
  activeStartCallback = null;
  activeTimeUpdateCallback = null;
  activeErrorCallback = null;
  const loadingCb = activeLoadingCallback;
  activeLoadingCallback = null;
  loadingCb?.(false);
  const cb = activeEndCallback;
  activeEndCallback = null;
  cb?.();
}

function startAudioElement(token: number, idx: number, blobUrl: string): void {
  if (!ttsPlayer || token !== activePlaybackToken) return;

  const seg = activeSegments[idx];
  const segWeight = activeSegmentWeights[idx] || Math.max(1, seg.text.length);
  let elapsedBefore = 0;
  for (let i = 0; i < idx; i += 1) {
    elapsedBefore += activeSegmentWeights[i] || 1;
  }

  const emitProgress = () => {
    if (token !== activePlaybackToken || !activeTimeUpdateCallback || activeTotalWeight <= 0) {
      return;
    }
    const dur = ttsPlayer.duration;
    const frac =
      Number.isFinite(dur) && dur > 0
        ? Math.min(0.99, Math.max(0, ttsPlayer.currentTime / dur))
        : 0;
    activeTimeUpdateCallback(elapsedBefore + segWeight * frac, activeTotalWeight);
  };

  ttsPlayer.src = blobUrl;
  ttsPlayer.playbackRate = activeRate;

  ttsPlayer.onloadedmetadata = () => {
    if (token !== activePlaybackToken) return;
    ttsPlayer.playbackRate = activeRate;
  };

  ttsPlayer.ontimeupdate = emitProgress;

  ttsPlayer.onplay = () => {
    if (token !== activePlaybackToken) return;
    ttsPlayer.playbackRate = activeRate;
    activeLoadingCallback?.(false);
    if (idx === 0 && activeStartCallback) {
      const cb = activeStartCallback;
      activeStartCallback = null;
      cb();
    }
    clearProgressTimer();
    if (activeTimeUpdateCallback) {
      activeTimeTimer = window.setInterval(emitProgress, 120);
      emitProgress();
    }
  };

  ttsPlayer.onended = () => {
    if (token !== activePlaybackToken) return;
    clearProgressTimer();
    if (activeTimeUpdateCallback && activeTotalWeight > 0) {
      activeTimeUpdateCallback(elapsedBefore + segWeight, activeTotalWeight);
    }
    playSegment(token, idx + 1);
  };

  ttsPlayer.onerror = () => {
    if (token !== activePlaybackToken) return;
    clearProgressTimer();
    activeErrorCallback?.('Ses dosyası oynatılamadı.');
    finishPlayback(token);
  };

  const playPromise = ttsPlayer.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch((err: unknown) => {
      if (token !== activePlaybackToken) return;
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'AbortError') return;
      clearProgressTimer();
      activeErrorCallback?.(errName || 'playback-error');
      finishPlayback(token);
    });
  }
}

function playSegment(token: number, idx: number): void {
  if (!ttsPlayer || token !== activePlaybackToken) return;
  if (idx >= activeSegments.length) {
    finishPlayback(token);
    return;
  }

  const seg = activeSegments[idx];
  const cachedUrl = ttsBlobUrlCache.get(getSegmentCacheKey(seg));
  if (cachedUrl) {
    activeLoadingCallback?.(false);
    startAudioElement(token, idx, cachedUrl);
    if (idx === 0) prefetchRemainingSegments(token, 0);
    return;
  }

  activeLoadingCallback?.(true);
  const controller = new AbortController();
  activeAbortController = controller;

  fetchSegmentBlobUrl(seg, controller.signal)
    .then((blobUrl) => {
      if (token !== activePlaybackToken) return;
      activeAbortController = null;
      startAudioElement(token, idx, blobUrl);
      if (idx === 0) prefetchRemainingSegments(token, 0);
    })
    .catch((err: unknown) => {
      if (token !== activePlaybackToken) return;
      if (err instanceof Error && err.name === 'AbortError') return;
      activeAbortController = null;
      const msg = err instanceof Error ? err.message : 'Ses sunucusuna bağlanılamadı.';
      activeErrorCallback?.(msg);
      finishPlayback(token);
    });
}

export function speakEnglish(
  text: string,
  rate: number = LISTENING_NORMAL_RATE,
  onStart?: () => void,
  onEnd?: () => void,
  options?: SpeakOptions
): boolean {
  if (!ttsPlayer || typeof window === 'undefined') {
    onEnd?.();
    return false;
  }

  stopSpeaking();

  const grade = options?.grade ?? activeSpeechGrade;
  const segments = buildTtsSegments(text, grade);
  if (segments.length === 0) {
    onEnd?.();
    return false;
  }

  const allCached = segments.every((seg) => ttsBlobUrlCache.has(getSegmentCacheKey(seg)));
  const token = activePlaybackToken;

  activeRate = resolvePlaybackRate(rate, grade);
  activeSegments = segments;
  activeSegmentWeights = segments.map((s) => Math.max(1, s.text.length));
  activeTotalWeight = activeSegmentWeights.reduce((sum, w) => sum + w, 0);
  activeStartCallback = onStart ?? null;
  activeEndCallback = onEnd ?? null;
  activeTimeUpdateCallback = options?.onTimeUpdate ?? null;
  activeLoadingCallback = options?.onLoadingChange ?? null;
  activeErrorCallback = options?.onError ?? null;

  options?.onCached?.(allCached);

  // Start segment 0 immediately on the single global ttsPlayer
  playSegment(token, 0);
  return true;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string; confidence: number };
      isFinal: boolean;
    };
    length: number;
  };
}

export function getSpeechRecognitionConstructor(): (new () => SpeechRecognitionInstance) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface WordComparison {
  word: string;
  matched: boolean;
}

export function scorePronunciation(target: string, spoken: string): {
  score: number;
  comparisons: WordComparison[];
} {
  const targetTokens = target
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
  const spokenNormTokens = new Set(normalizeText(spoken).split(' ').filter(Boolean));
  const spokenRaw = normalizeText(spoken);

  if (targetTokens.length === 0) {
    return { score: 0, comparisons: [] };
  }

  let matchedCount = 0;
  const comparisons: WordComparison[] = targetTokens.map((original) => {
    const clean = normalizeText(original);
    const exactMatch = spokenNormTokens.has(clean);
    const fuzzyMatch =
      !exactMatch &&
      clean.length >= 4 &&
      Array.from(spokenNormTokens).some(
        (s) =>
          s.startsWith(clean.slice(0, Math.max(3, clean.length - 1))) ||
          clean.startsWith(s.slice(0, Math.max(3, s.length - 1)))
      );
    const matched = exactMatch || fuzzyMatch;
    if (matched) matchedCount += 1;
    return { word: original, matched };
  });

  let score = Math.round((matchedCount / targetTokens.length) * 100);
  if (normalizeText(target) === spokenRaw && spokenRaw.length > 0) {
    score = 100;
  }

  return { score, comparisons };
}

export function startListeningSpeech(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (message: string) => void,
  onEnd: () => void
): (() => void) | null {
  const RecCtor = getSpeechRecognitionConstructor();
  if (!RecCtor) {
    onError('Bu tarayıcıda ses tanıma desteklenmiyor. Alternatif telaffuz pratiğini kullanabilirsin.');
    onEnd();
    return null;
  }

  try {
    const recognition = new RecCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      let full = '';
      let finalFlag = false;
      for (let i = 0; i < event.results.length; i++) {
        full += event.results[i][0].transcript;
        if (event.results[i].isFinal) finalFlag = true;
      }
      onResult(full.trim(), finalFlag);
    };

    recognition.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        onError('Mikrofon izni verilmedi. Alternatif telaffuz pratiği moduna geçebilirsin.');
      } else if (e.error === 'no-speech') {
        onError('Ses algılanamadı. Tekrar deneyip mikrofona daha net konuş.');
      } else {
        onError('Ses kaydı sırasında bir sorun oluştu. Alternatif pratik modunu deneyebilirsin.');
      }
    };

    recognition.onend = () => onEnd();
    recognition.start();

    return () => {
      try {
        recognition.stop();
      } catch {
        // Already stopped
      }
    };
  } catch {
    onError('Mikrofon başlatılamadı. Alternatif pratik modunu kullanabilirsin.');
    onEnd();
    return null;
  }
}
