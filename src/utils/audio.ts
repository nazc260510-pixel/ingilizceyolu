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
// Gemini TTS HTML5 Audio Engine (24kHz 16-bit mono PCM -> 44-byte WAV Blob)
// ──────────────────────────────────────────────────────────────────────────

export const LISTENING_NORMAL_RATE = 1.0 as const;
export const LISTENING_SLOW_RATE = 0.75 as const;

export interface SpeakOptions {
  grade?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  onLoadingChange?: (loading: boolean) => void;
  onError?: (message: string) => void;
  onCached?: (fromCache: boolean) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

const ttsBlobUrlCache = new Map<string, string>();
const inFlightTtsRequests = new Map<string, Promise<string>>();

let activeAudio: HTMLAudioElement | null = null;
let activePlaybackToken = 0;
let activeGrade: 2 | 3 | 4 | 5 | 6 | 7 | 8 = 5;
let activeEndCallback: (() => void) | null = null;
let activeLoadingCallback: ((loading: boolean) => void) | null = null;
let activeTimeTimer: number | null = null;
let activeRate = 1.0;

export function setActiveSpeechGrade(grade: 2 | 3 | 4 | 5 | 6 | 7 | 8): void {
  activeGrade = grade;
}

/**
 * Converts base64-encoded TTS audio (either a complete RIFF/WAVE file from Gemini 3.8 TTS
 * or headerless 24kHz 16-bit mono L16 PCM from Gemini 2.5 TTS) into a playable audio/wav Object URL.
 */
export function pcmBase64ToWavBlobUrl(
  base64Audio: string,
  sampleRate: number = 24000,
  numChannels: number = 1,
  bitsPerSample: number = 16,
  mimeType?: string
): string {
  const binaryString = window.atob(base64Audio);
  const byteLength = binaryString.length;
  const audioBytes = new Uint8Array(byteLength);
  for (let i = 0; i < byteLength; i += 1) {
    audioBytes[i] = binaryString.charCodeAt(i);
  }

  const hasRiffHeader =
    byteLength >= 12 &&
    audioBytes[0] === 0x52 && // R
    audioBytes[1] === 0x49 && // I
    audioBytes[2] === 0x46 && // F
    audioBytes[3] === 0x46 && // F
    audioBytes[8] === 0x57 && // W
    audioBytes[9] === 0x41 && // A
    audioBytes[10] === 0x56 && // V
    audioBytes[11] === 0x45; // E

  if (hasRiffHeader || mimeType?.toLowerCase().includes('audio/wav')) {
    const blob = new Blob([audioBytes], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  }

  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const wavBuffer = new ArrayBuffer(44 + byteLength);
  const view = new DataView(wavBuffer);

  const writeAscii = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      view.setUint8(offset + i, value.charCodeAt(i));
    }
  };

  // RIFF chunk descriptor
  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + byteLength, true);
  writeAscii(8, 'WAVE');

  // fmt sub-chunk
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // AudioFormat = PCM (1)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);

  // data sub-chunk
  writeAscii(36, 'data');
  view.setUint32(40, byteLength, true);

  // Copy raw PCM samples right after the 44-byte header
  new Uint8Array(wavBuffer, 44).set(audioBytes);

  const blob = new Blob([wavBuffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export function getTtsCacheKey(text: string, grade: number): string {
  const bucket = grade <= 4 ? 'elem' : 'mid';
  return `${bucket}:${text.trim()}`;
}

export function isTtsCached(text: string, grade: number = activeGrade): boolean {
  return ttsBlobUrlCache.has(getTtsCacheKey(text, grade));
}

export function setActivePlaybackRate(rate: number): void {
  const clamped = Math.max(0.5, Math.min(2.0, rate));
  activeRate = clamped;
  if (activeAudio) {
    activeAudio.playbackRate = clamped;
  }
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  if (activeTimeTimer !== null) {
    window.clearInterval(activeTimeTimer);
    activeTimeTimer = null;
  }
  if (activeLoadingCallback) {
    activeLoadingCallback(false);
    activeLoadingCallback = null;
  }
  if (activeAudio) {
    activeAudio.onplay = null;
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.ontimeupdate = null;
    activeAudio.pause();
    try {
      activeAudio.currentTime = 0;
    } catch {
      // Ignore if media isn't ready
    }
    activeAudio = null;
  }
  if (activeEndCallback) {
    const cb = activeEndCallback;
    activeEndCallback = null;
    cb();
  }
}

const TURKISH_NAME_PHONETIC_MAP: Record<string, string> = {
  Mert: 'Mért',
  Kerem: 'Kérém',
  Emre: 'Emré',
  Ece: 'Écé',
  Ayşe: 'Ayshé',
  Ömer: 'Ömér',
  Ahmet: 'Ahmét',
  Mehmet: 'Méhmét',
  Berke: 'Bérké',
  Berk: 'Bérk',
  Beren: 'Bérén',
  Cemre: 'Jémré',
  Ceren: 'Jérén',
  Cem: 'Jém',
  Defne: 'Défné',
  Deniz: 'Déniz',
  Efe: 'Éfé',
  Ege: 'Égé',
  Elif: 'Élif',
  Emir: 'Émir',
  Eren: 'Érén',
  Erdem: 'Érdém',
  Eylül: 'Éylül',
  Güneş: 'Günesh',
  Kemal: 'Kémal',
  Melis: 'Mélis',
  Merve: 'Mérvé',
  Nehir: 'Néhir',
  Özge: 'Özgé',
  Pelin: 'Pélin',
  Selin: 'Sélin',
  Selma: 'Sélma',
  Sena: 'Séna',
  Zeynep: 'Zéynép',
  İpek: 'İpék',
  Barış: 'Barısh',
  Yağmur: 'Yagmur',
  Yiğit: 'Yigit',
};

const TURKISH_NAME_REGEX = new RegExp(
  `(^|[^A-Za-zÀ-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü])(${Object.keys(TURKISH_NAME_PHONETIC_MAP)
    .sort((a, b) => b.length - a.length)
    .join('|')})(?=$|[^A-Za-zÀ-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü])`,
  'g'
);

export function normalizeTurkishNamesForTts(text: string): string {
  return text.replace(TURKISH_NAME_REGEX, (_full, prefix: string, name: string) => {
    return `${prefix}${TURKISH_NAME_PHONETIC_MAP[name] ?? name}`;
  });
}

async function fetchGeminiTtsBlobUrl(
  text: string,
  grade: 2 | 3 | 4 | 5 | 6 | 7 | 8
): Promise<{
  url: string;
  fromCache: boolean;
}> {
  const key = getTtsCacheKey(text, grade);
  const existing = ttsBlobUrlCache.get(key);
  if (existing) {
    return { url: existing, fromCache: true };
  }

  let promise = inFlightTtsRequests.get(key);
  if (!promise) {
    promise = (async () => {
      const ttsText = normalizeTurkishNamesForTts(text);
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: ttsText, grade }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        audioData?: string;
        mimeType?: string;
        sampleRate?: number;
        channels?: number;
        bitDepth?: number;
        error?: string;
      };

      if (!response.ok || !payload.audioData) {
        throw new Error(
          payload.error || 'Ses oluşturulurken bir sorun oluştu. Lütfen tekrar deneyin.'
        );
      }

      const wavUrl = pcmBase64ToWavBlobUrl(
        payload.audioData,
        payload.sampleRate || 24000,
        payload.channels || 1,
        payload.bitDepth || 16,
        payload.mimeType
      );
      ttsBlobUrlCache.set(key, wavUrl);
      return wavUrl;
    })().finally(() => {
      inFlightTtsRequests.delete(key);
    });
    inFlightTtsRequests.set(key, promise);
  }

  const url = await promise;
  return { url, fromCache: false };
}

export function speakEnglish(
  text: string,
  rate: number = 1.0,
  onStart?: () => void,
  onEnd?: () => void,
  options?: SpeakOptions
): boolean {
  const cleanText = text.trim();
  if (!cleanText || typeof window === 'undefined') {
    onEnd?.();
    return false;
  }

  stopSpeaking();

  const token = activePlaybackToken;
  const resolvedGrade = options?.grade ?? activeGrade;
  const clampedRate = Math.max(0.5, Math.min(2.0, rate));
  const alreadyCached = isTtsCached(cleanText, resolvedGrade);

  activeEndCallback = onEnd ?? null;
  activeLoadingCallback = options?.onLoadingChange ?? null;
  activeRate = clampedRate;

  if (!alreadyCached) {
    options?.onLoadingChange?.(true);
  }

  fetchGeminiTtsBlobUrl(cleanText, resolvedGrade)
    .then(({ url, fromCache }) => {
      if (token !== activePlaybackToken) return;

      options?.onCached?.(fromCache);
      if (activeLoadingCallback) {
        activeLoadingCallback(false);
        activeLoadingCallback = null;
      }

      const audio = new Audio(url);
      audio.playbackRate = activeRate;
      audio.preload = 'auto';
      activeAudio = audio;

      const emitProgress = () => {
        if (token !== activePlaybackToken) return;
        if (options?.onTimeUpdate && Number.isFinite(audio.duration) && audio.duration > 0) {
          options.onTimeUpdate(audio.currentTime, audio.duration);
        }
      };

      audio.ontimeupdate = emitProgress;

      audio.onplay = () => {
        if (token !== activePlaybackToken) return;
        if (activeTimeTimer !== null) {
          window.clearInterval(activeTimeTimer);
        }
        if (options?.onTimeUpdate) {
          activeTimeTimer = window.setInterval(emitProgress, 110);
        }
        onStart?.();
        emitProgress();
      };

      audio.onended = () => {
        if (token !== activePlaybackToken) return;
        if (activeTimeTimer !== null) {
          window.clearInterval(activeTimeTimer);
          activeTimeTimer = null;
        }
        activeAudio = null;
        const cb = activeEndCallback;
        activeEndCallback = null;
        cb?.();
      };

      audio.onerror = () => {
        if (token !== activePlaybackToken) return;
        if (activeTimeTimer !== null) {
          window.clearInterval(activeTimeTimer);
          activeTimeTimer = null;
        }
        activeAudio = null;
        options?.onError?.('Ses oynatılamadı. Lütfen tekrar deneyin.');
        const cb = activeEndCallback;
        activeEndCallback = null;
        cb?.();
      };

      audio.play().catch(() => {
        if (token !== activePlaybackToken) return;
        if (activeTimeTimer !== null) {
          window.clearInterval(activeTimeTimer);
          activeTimeTimer = null;
        }
        activeAudio = null;
        options?.onError?.('Tarayıcı ses oynatmayı engelledi. Lütfen tekrar tıklayın.');
        const cb = activeEndCallback;
        activeEndCallback = null;
        cb?.();
      });
    })
    .catch((err: unknown) => {
      if (token !== activePlaybackToken) return;
      if (activeLoadingCallback) {
        activeLoadingCallback(false);
        activeLoadingCallback = null;
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Ses oluşturulurken bir bağlantı hatası oluştu.';
      options?.onError?.(message);
      const cb = activeEndCallback;
      activeEndCallback = null;
      cb?.();
    });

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
