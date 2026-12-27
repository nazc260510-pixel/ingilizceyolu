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

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(
  text: string,
  rate: number = 0.95,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (!isSpeechSynthesisSupported()) {
    onEnd?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang === 'en-GB' && v.localService) ||
    voices.find((v) => v.lang === 'en-US' && v.localService) ||
    voices.find((v) => v.lang.startsWith('en-GB')) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en'));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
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
