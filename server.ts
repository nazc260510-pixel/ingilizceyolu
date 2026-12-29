import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const MAX_TEXT_LENGTH = 3000;
const MAX_CACHE_SIZE = 120;

const ELEMENTARY_PROMPT =
  'Read this aloud for elementary school English learners (ages 7-10) in a cheerful, encouraging, very clear, and slightly slow pace with distinct pronunciation: ';
const MIDDLE_SCHOOL_PROMPT =
  'Read this English listening passage for middle school students clearly, naturally, and fluently like a native English teacher, with natural intonation and exam-ready clarity: ';

interface TtsCacheEntry {
  audioData: string;
  mimeType: string;
  sampleRate: number;
  channels: number;
  bitDepth: number;
  mode: 'single' | 'multi';
  voices: string[];
}

const ttsCache = new Map<string, TtsCacheEntry>();

let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

function setCachedTts(key: string, entry: TtsCacheEntry): void {
  if (ttsCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, entry);
}

/**
 * Detects if a passage is formatted as a two-speaker dialogue (e.g. "A: ... / B: ..." or "Alice: ... / Tom: ...").
 * Returns the exact normalized dialogue script and the 2 distinct speaker labels when eligible for
 * Gemini multiSpeakerVoiceConfig (which requires exactly 2 speakers).
 */
function detectTwoSpeakerDialogue(rawText: string): {
  isDialogue: boolean;
  speakers: [string, string] | null;
  script: string;
} {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  const lines = normalized
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  // Skip labels that are common English prose prefixes, not speaker names
  const nonSpeakerLabels = new Set([
    'note',
    'tip',
    'example',
    'examples',
    'warning',
    'hint',
    'time',
    'date',
    'place',
    'fee',
    'rsvp',
    'title',
    'hall',
    'step',
    'rule',
  ]);

  const speakerRegex = /^([A-Za-zÇĞİÖŞÜçğıöşü][A-Za-z0-9ÇĞİÖŞÜçğıöşü._' -]{0,20}):\s+(.+)$/;

  if (lines.length >= 2) {
    const foundOrder: string[] = [];
    const seenLower = new Map<string, string>();
    let matchedLineCount = 0;

    for (const line of lines) {
      const m = line.match(speakerRegex);
      if (!m) continue;
      const label = m[1].trim();
      const lower = label.toLowerCase();
      if (nonSpeakerLabels.has(lower)) continue;
      if (label.split(/\s+/).length > 3) continue;
      matchedLineCount += 1;
      if (!seenLower.has(lower)) {
        seenLower.set(lower, label);
        foundOrder.push(label);
      }
    }

    if (matchedLineCount >= 2 && foundOrder.length === 2) {
      return {
        isDialogue: true,
        speakers: [foundOrder[0], foundOrder[1]],
        script: lines.join('\n'),
      };
    }
  }

  // Inline dialogue check: e.g. "A: Hi! B: Hello!" or "Sam: How are you? Mia: Great!"
  const inlineMatches = [...normalized.matchAll(/(?:^|\s)([A-Z][A-Za-z]{0,14}):\s+/g)];
  if (inlineMatches.length >= 2) {
    const distinct: string[] = [];
    const seen = new Set<string>();
    for (const m of inlineMatches) {
      const label = m[1].trim();
      const lower = label.toLowerCase();
      if (nonSpeakerLabels.has(lower)) continue;
      if (!seen.has(lower)) {
        seen.add(lower);
        distinct.push(label);
      }
    }
    if (distinct.length === 2) {
      const formatted = normalized.replace(
        /\s+([A-Z][A-Za-z]{0,14}):\s+/g,
        '\n$1: '
      );
      return {
        isDialogue: true,
        speakers: [distinct[0], distinct[1]],
        script: formatted,
      };
    }
  }

  return { isDialogue: false, speakers: null, script: normalized };
}

function parseSampleRate(mimeType: string | undefined): number {
  if (!mimeType) return 24000;
  const match = mimeType.match(/rate=(\d+)/i);
  if (match) {
    const parsed = Number(match[1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return 24000;
}

async function generateTtsWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContent']>[0]
) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      const retryable = status === 429 || status === 500 || status === 503 || status === 504;
      if (!retryable || attempt === 1) break;
      await new Promise((resolve) => setTimeout(resolve, 650));
    }
  }
  throw lastError;
}

const app = express();
app.use(express.static(path.resolve(import.meta.dirname, 'public')));
app.use(express.json({ limit: '64kb' }));

app.post('/api/tts', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Seslendirme servisi şu anda yapılandırılmamış. Lütfen daha sonra tekrar deneyin.',
    });
    return;
  }

  const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  if (!rawText) {
    res.status(400).json({ error: 'Seslendirilecek metin boş olamaz.' });
    return;
  }
  if (rawText.length > MAX_TEXT_LENGTH) {
    res.status(400).json({ error: 'Metin seslendirme sınırı için çok uzun.' });
    return;
  }

  const rawGrade = Number(req.body?.grade);
  const grade =
    Number.isFinite(rawGrade) && rawGrade >= 2 && rawGrade <= 8
      ? Math.round(rawGrade)
      : 5;
  const isElementary = grade <= 4;
  const levelBucket = isElementary ? 'elem' : 'mid';
  const instructionPrompt = isElementary ? ELEMENTARY_PROMPT : MIDDLE_SCHOOL_PROMPT;

  const dialogue = detectTwoSpeakerDialogue(rawText);
  const cacheKey = `${levelBucket}:${dialogue.isDialogue ? 'multi' : 'single'}:${
    dialogue.speakers ? dialogue.speakers.join('|') : '-'
  }:${dialogue.script}`;

  const cached = ttsCache.get(cacheKey);
  if (cached) {
    res.json({ ...cached, cached: true });
    return;
  }

  try {
    const speechConfig = dialogue.isDialogue && dialogue.speakers
      ? {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: dialogue.speakers[0],
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: isElementary ? 'Aoede' : 'Kore',
                  },
                },
              },
              {
                speaker: dialogue.speakers[1],
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: isElementary ? 'Puck' : 'Charon',
                  },
                },
              },
            ],
          },
        }
      : {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: isElementary ? 'Puck' : 'Kore',
            },
          },
        };

    const fullPrompt = dialogue.isDialogue
      ? `${instructionPrompt}\n${dialogue.script}`
      : `${instructionPrompt}${dialogue.script}`;

    const response = await generateTtsWithRetry(ai, {
      model: TTS_MODEL,
      contents: [{ parts: [{ text: fullPrompt }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig,
      },
    });

    const parts = response.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find((p) => p.inlineData?.data);
    const inlineData = audioPart?.inlineData;

    if (!inlineData?.data) {
      res.status(502).json({
        error: 'Ses verisi oluşturulamadı. Lütfen tekrar deneyin.',
      });
      return;
    }

    const mimeType = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const sampleRate = parseSampleRate(mimeType);
    const voices = dialogue.isDialogue
      ? isElementary
        ? ['Aoede', 'Puck']
        : ['Kore', 'Charon']
      : [isElementary ? 'Puck' : 'Kore'];

    const entry: TtsCacheEntry = {
      audioData: inlineData.data,
      mimeType,
      sampleRate,
      channels: 1,
      bitDepth: 16,
      mode: dialogue.isDialogue ? 'multi' : 'single',
      voices,
    };

    setCachedTts(cacheKey, entry);
    res.json({ ...entry, cached: false });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    console.error('[TTS API Error]', status ?? 'unknown', (err as Error)?.message || err);

    if (status === 429) {
      res.status(429).json({
        error: 'Seslendirme kotası anlık olarak doldu. Birkaç saniye sonra tekrar deneyin.',
      });
      return;
    }
    if (status === 401 || status === 403) {
      res.status(502).json({
        error: 'Seslendirme anahtarı doğrulanamadı.',
      });
      return;
    }

    res.status(502).json({
      error: 'Ses oluşturulurken bir bağlantı hatası oluştu. Lütfen tekrar deneyin.',
    });
  }
});

async function startServer(): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(import.meta.dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
