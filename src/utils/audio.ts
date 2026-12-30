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
// Native Browser SpeechSynthesis Engine (Quota-Free, Zero External APIs)
// - Works offline across iPhone Safari, Android, Desktop, and Blogger
// - Selects best natural voice: Samantha, Google US English, Daniel,
//   Google UK English Female, Karen, or first en-US / en-GB voice
// - Strips parenthetical translations "( ... )", speaker labels ("A:", "B:"),
//   and normalizes "a.m." -> "AM" / "p.m." -> "PM"
// - Uses lang = "en-US", default rate = 0.88, cancel() before play,
//   and sequential onend chunk chaining so iPhone Safari never cuts off
// ──────────────────────────────────────────────────────────────────────────

export const LISTENING_NORMAL_RATE = 1.0 as const;
export const LISTENING_SLOW_RATE = 0.75 as const;
export const DEFAULT_TTS_RATE = 0.88 as const;

const MAX_TTS_CHUNK_LENGTH = 150;

const PREFERRED_VOICE_NAMES = [
  'Samantha',
  'Google US English',
  'Daniel',
  'Google UK English Female',
  'Karen',
] as const;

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

export interface SpeakOptions {
  grade?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  onLoadingChange?: (loading: boolean) => void;
  onError?: (message: string) => void;
  onCached?: (fromCache: boolean) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

let activeSpeechGrade: 2 | 3 | 4 | 5 | 6 | 7 | 8 = 5;
let activePlaybackToken = 0;
let activeRate: number = DEFAULT_TTS_RATE;
let activeChunks: string[] = [];
let activeChunkWeights: number[] = [];
let activeTotalWeight = 0;
let activeEndCallback: (() => void) | null = null;
let activeStartCallback: (() => void) | null = null;
let activeTimeUpdateCallback: ((currentTime: number, duration: number) => void) | null = null;
let activeLoadingCallback: ((loading: boolean) => void) | null = null;
let cachedBestVoice: SpeechSynthesisVoice | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;
let voicesListenerAttached = false;

function hasSpeechSynthesis(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function selectBestEnglishVoice(
  voices?: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!hasSpeechSynthesis()) return null;
  let list = voices;
  if (!list || list.length === 0) {
    try {
      list = window.speechSynthesis.getVoices();
    } catch {
      return null;
    }
  }
  if (!list || list.length === 0) return null;

  for (const preferred of PREFERRED_VOICE_NAMES) {
    const exact = list.find((v) => v.name === preferred);
    if (exact) return exact;
    const partial = list.find((v) => v.name.toLowerCase().includes(preferred.toLowerCase()));
    if (partial) return partial;
  }

  const normalizeLang = (lang: string) => (lang || '').replace('_', '-').toLowerCase();
  const enUsOrGb = list.find((v) => {
    const lang = normalizeLang(v.lang);
    return (
      lang === 'en-us' ||
      lang.startsWith('en-us-') ||
      lang === 'en-gb' ||
      lang.startsWith('en-gb-')
    );
  });
  if (enUsOrGb) return enUsOrGb;

  return list.find((v) => normalizeLang(v.lang).startsWith('en')) ?? null;
}

function ensureVoicesListener(): void {
  if (voicesListenerAttached || !hasSpeechSynthesis()) return;
  voicesListenerAttached = true;

  const refreshVoice = () => {
    cachedBestVoice = selectBestEnglishVoice();
  };

  refreshVoice();
  try {
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoice);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    }
  } catch {
    // Ignore browsers without voiceschanged event support
  }
}

if (typeof window !== 'undefined') {
  ensureVoicesListener();
}

function resolvePlaybackRate(requestedRate: number | undefined): number {
  if (requestedRate === undefined || !Number.isFinite(requestedRate)) {
    return DEFAULT_TTS_RATE;
  }
  if (requestedRate >= DEFAULT_TTS_RATE) {
    return DEFAULT_TTS_RATE;
  }
  return Math.max(0.5, Math.min(DEFAULT_TTS_RATE, requestedRate));
}

export function setActiveSpeechGrade(grade: 2 | 3 | 4 | 5 | 6 | 7 | 8): void {
  activeSpeechGrade = grade;
}

/**
 * Strips parenthetical Turkish translations "( ... )", speaker labels like "A:" / "B:",
 * and converts "a.m." -> "AM" and "p.m." -> "PM" for fluent reading.
 * Uses zero regex lookbehinds for full compatibility across iOS Safari versions.
 */
export function cleanTextForTts(rawText: string): string {
  const withoutParensAndTime = rawText
    .replace(/\([^)]*\)/g, ' ')
    .replace(/(\d)\s*([ap])\s*\.\s*m\.?(?![A-Za-z0-9])/gi, (_, digit: string, letter: string) =>
      `${digit} ${letter.toLowerCase() === 'a' ? 'AM' : 'PM'}`
    )
    .replace(
      /(^|[^A-Za-z])([ap])\s*\.\s*m\.?(?![A-Za-z0-9])/gi,
      (_, prefix: string, letter: string) =>
        `${prefix}${letter.toLowerCase() === 'a' ? 'AM' : 'PM'}`
    )
    .replace(/\r\n/g, '\n');

  const cleanedLines = withoutParensAndTime
    .split('\n')
    .map((line) => {
      const stripLabel = (full: string, sep: string, label: string) => {
        const cleanLabel = label.replace(/\s+/g, ' ').trim();
        const firstWord = cleanLabel.split(' ')[0]?.toLowerCase() || '';
        if (
          NON_SPEAKER_LABELS.has(cleanLabel.toLowerCase()) ||
          NON_SPEAKER_LABELS.has(firstWord) ||
          firstWord === 'am' ||
          firstWord === 'pm'
        ) {
          return full;
        }
        return sep;
      };

      return line
        .replace(
          /^()([A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü'-]{0,14}(?:\s+(?:\d+|[A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü'-]{0,12}))?):\s+/g,
          stripLabel
        )
        .replace(
          /(^|[.!?]\s+)([A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü'-]{0,14}(?:\s+(?:\d+|[A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü'-]{0,12}))?):\s+/g,
          stripLabel
        )
        .replace(/[ \t]+/g, ' ')
        .trim();
    })
    .filter(Boolean);

  return cleanedLines.join('\n').trim();
}

function splitLongTextIntoChunks(text: string): string[] {
  const lines = text
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  const chunks: string[] = [];

  const pushPiece = (piece: string) => {
    const trimmed = piece.trim();
    if (!trimmed) return;
    if (trimmed.length <= MAX_TTS_CHUNK_LENGTH) {
      chunks.push(trimmed);
      return;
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
  };

  for (const line of lines) {
    const sentences = line.match(/[^.!?;]+[.!?;]+|[^.!?;]+$/g) || [line];
    for (const sentence of sentences) {
      const trimmed = sentence.trim();
      if (!trimmed) continue;
      if (trimmed.length <= MAX_TTS_CHUNK_LENGTH) {
        chunks.push(trimmed);
        continue;
      }
      // Break overly long sentences at comma clauses first before word-level split
      const clauses = trimmed.match(/[^,]+,+|[^,]+$/g) || [trimmed];
      let clauseBuffer = '';
      for (const clause of clauses) {
        const c = clause.trim();
        if (!c) continue;
        const candidate = clauseBuffer ? `${clauseBuffer} ${c}` : c;
        if (candidate.length <= MAX_TTS_CHUNK_LENGTH) {
          clauseBuffer = candidate;
        } else {
          if (clauseBuffer) pushPiece(clauseBuffer);
          if (c.length <= MAX_TTS_CHUNK_LENGTH) {
            clauseBuffer = c;
          } else {
            pushPiece(c);
            clauseBuffer = '';
          }
        }
      }
      if (clauseBuffer) pushPiece(clauseBuffer);
    }
  }

  return chunks;
}

export function splitTextIntoTtsChunks(rawText: string): string[] {
  return splitLongTextIntoChunks(cleanTextForTts(rawText));
}

export function setActivePlaybackRate(rate: number): void {
  activeRate = resolvePlaybackRate(rate);
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  activeChunks = [];
  activeChunkWeights = [];
  activeTotalWeight = 0;
  activeStartCallback = null;
  activeTimeUpdateCallback = null;

  const loadingCb = activeLoadingCallback;
  activeLoadingCallback = null;
  loadingCb?.(false);

  if (currentUtterance) {
    currentUtterance.onstart = null;
    currentUtterance.onend = null;
    currentUtterance.onerror = null;
    currentUtterance.onboundary = null;
    currentUtterance = null;
  }

  if (hasSpeechSynthesis()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser speechSynthesis errors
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
  activeChunks = [];
  activeChunkWeights = [];
  activeTotalWeight = 0;
  activeStartCallback = null;
  activeTimeUpdateCallback = null;
  currentUtterance = null;

  const loadingCb = activeLoadingCallback;
  activeLoadingCallback = null;
  loadingCb?.(false);

  const cb = activeEndCallback;
  activeEndCallback = null;
  cb?.();
}

function speakChunk(token: number, idx: number): void {
  if (!hasSpeechSynthesis() || token !== activePlaybackToken) return;
  if (idx >= activeChunks.length) {
    finishPlayback(token);
    return;
  }

  const chunkText = activeChunks[idx];
  const segWeight = activeChunkWeights[idx] || Math.max(1, chunkText.length);
  let elapsedBefore = 0;
  for (let i = 0; i < idx; i += 1) {
    elapsedBefore += activeChunkWeights[i] || 1;
  }

  const utterance = new SpeechSynthesisUtterance(chunkText);
  utterance.lang = 'en-US';
  utterance.rate = activeRate;

  const voice = selectBestEnglishVoice() || cachedBestVoice;
  if (voice) {
    cachedBestVoice = voice;
    utterance.voice = voice;
  }

  currentUtterance = utterance;

  utterance.onstart = () => {
    if (token !== activePlaybackToken) return;
    activeLoadingCallback?.(false);
    if (idx === 0 && activeStartCallback) {
      const cb = activeStartCallback;
      activeStartCallback = null;
      cb();
    }
    if (activeTimeUpdateCallback && activeTotalWeight > 0) {
      activeTimeUpdateCallback(elapsedBefore, activeTotalWeight);
    }
  };

  utterance.onboundary = (event: SpeechSynthesisEvent) => {
    if (token !== activePlaybackToken || !activeTimeUpdateCallback || activeTotalWeight <= 0) {
      return;
    }
    const charIndex = typeof event.charIndex === 'number' ? event.charIndex : 0;
    const frac =
      chunkText.length > 0 ? Math.min(0.99, Math.max(0, charIndex / chunkText.length)) : 0;
    activeTimeUpdateCallback(elapsedBefore + segWeight * frac, activeTotalWeight);
  };

  utterance.onend = () => {
    if (token !== activePlaybackToken) return;
    if (activeTimeUpdateCallback && activeTotalWeight > 0) {
      activeTimeUpdateCallback(elapsedBefore + segWeight, activeTotalWeight);
    }
    speakChunk(token, idx + 1);
  };

  utterance.onerror = () => {
    if (token !== activePlaybackToken) return;
    finishPlayback(token);
  };

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    finishPlayback(token);
  }
}

export function speakEnglish(
  text: string,
  rate: number = LISTENING_NORMAL_RATE,
  onStart?: () => void,
  onEnd?: () => void,
  options?: SpeakOptions
): boolean {
  if (!hasSpeechSynthesis()) {
    onEnd?.();
    return false;
  }

  ensureVoicesListener();
  stopSpeaking();
  window.speechSynthesis.cancel();

  if (options?.grade) {
    activeSpeechGrade = options.grade;
  }

  const chunks = splitTextIntoTtsChunks(text);
  if (chunks.length === 0) {
    onEnd?.();
    return false;
  }

  const token = activePlaybackToken;
  activeRate = resolvePlaybackRate(rate);
  activeChunks = chunks;
  activeChunkWeights = chunks.map((c) => Math.max(1, c.length));
  activeTotalWeight = activeChunkWeights.reduce((sum, w) => sum + w, 0);
  activeStartCallback = onStart ?? null;
  activeEndCallback = onEnd ?? null;
  activeTimeUpdateCallback = options?.onTimeUpdate ?? null;
  activeLoadingCallback = options?.onLoadingChange ?? null;

  options?.onCached?.(true);
  options?.onLoadingChange?.(false);

  speakChunk(token, 0);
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
