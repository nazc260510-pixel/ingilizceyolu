import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const TTS_38_LITE_MODEL = 'gemini-3.8-flash-lite-tts';
const TTS_38_MULTI_MODEL = 'gemini-3.8-flash-tts';
const MAX_TEXT_LENGTH = 3000;
const MAX_CACHE_SIZE = 250;

const ELEMENTARY_PROMPT =
  'Read this aloud for elementary school English learners (ages 7-10) in a cheerful, encouraging, very clear, and slightly slow pace with distinct pronunciation: ';
const MIDDLE_SCHOOL_PROMPT =
  'Read this English listening passage for middle school students clearly, naturally, and fluently like a native English teacher, with natural intonation and exam-ready clarity: ';

const ELEMENTARY_STYLE =
  'Cheerful, encouraging, very clear, and slightly slow-paced English teacher for elementary learners ages 7-10 with distinct pronunciation';
const MIDDLE_SCHOOL_STYLE =
  'Clear, natural, fluent native English teacher for middle school students with natural intonation and exam-ready clarity';

interface TtsCacheEntry {
  audioData: string;
  mimeType: string;
  sampleRate: number;
  channels: number;
  bitDepth: number;
  mode: 'single' | 'multi';
  voices: string[];
  model: string;
}

const ttsCache = new Map<string, TtsCacheEntry>();
const modelCooldownUntil = new Map<string, number>();

let geminiClient: GoogleGenAI | null = null;
let audioAiClient: GoogleGenAI | null = null;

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

function getAudioAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!audioAiClient) {
    audioAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return audioAiClient;
}

function setCachedTts(key: string, entry: TtsCacheEntry): void {
  if (ttsCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, entry);
}

function isModelInCooldown(model: string): boolean {
  const until = modelCooldownUntil.get(model);
  if (!until) return false;
  if (Date.now() >= until) {
    modelCooldownUntil.delete(model);
    return false;
  }
  return true;
}

function isDailyQuotaError(err: unknown): boolean {
  const msg = String((err as Error)?.message || err || '');
  return (
    /generate_content_free_tier_requests|PerDay|free_tier|quota exceeded/i.test(msg) &&
    /limit:\s*\d+|Please retry in \d+h/i.test(msg)
  );
}

function setModelCooldownFromError(model: string, err: unknown): void {
  const msg = String((err as Error)?.message || err || '');
  const hoursMatch = msg.match(/retry in\s+(\d+)h/i);
  if (hoursMatch) {
    const hours = Math.min(24, Math.max(1, Number(hoursMatch[1])));
    modelCooldownUntil.set(model, Date.now() + hours * 60 * 60 * 1000);
    return;
  }
  if (isDailyQuotaError(err)) {
    modelCooldownUntil.set(model, Date.now() + 60 * 60 * 1000);
    return;
  }
  modelCooldownUntil.set(model, Date.now() + 45 * 1000);
}

/**
 * Detects if a passage is formatted as a two-speaker dialogue (e.g. "A: ... / B: ..." or "Alice: ... / Tom: ...").
 * Returns the normalized dialogue script and the 2 distinct speaker labels when eligible for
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
    'morning',
    'afternoon',
    'evening',
    'today',
    'tomorrow',
    'yesterday',
    'answer',
    'question',
    'topic',
    'subject',
    'address',
    'phone',
    'email',
    'website',
    'summary',
    'result',
    'info',
    'name',
    'age',
    'class',
    'grade',
    'menu',
    'price',
    'hours',
    'location',
  ]);

  const speakerRegex = /^([A-Za-zÀ-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü][A-Za-z0-9À-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü._' -]{0,20}):\s+(.+)$/;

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
  const inlineMatches = [
    ...normalized.matchAll(/(?:^|\s)([A-ZÀ-ÖØ-ÞÇĞİÖŞÜ][A-Za-zÀ-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü]{0,14}):\s+/g),
  ];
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
        /\s+([A-ZÀ-ÖØ-ÞÇĞİÖŞÜ][A-Za-zÀ-ÖØ-öø-ÿÇĞİÖŞÜçğıöşü]{0,14}):\s+/g,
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

function getErrorStatus(err: unknown): number | undefined {
  const e = err as { status?: number; statusCode?: number; error?: { code?: number } };
  return e?.status ?? e?.statusCode ?? e?.error?.code;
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
      const status = getErrorStatus(err);
      if (status === 429 && isDailyQuotaError(err)) {
        break;
      }
      const retryable = status === 429 || status === 500 || status === 503 || status === 504;
      if (!retryable || attempt === 1) break;
      await new Promise((resolve) => setTimeout(resolve, 900));
    }
  }
  throw lastError;
}

function build38DialogueInput(
  script: string,
  speakers: [string, string],
  style: string
): Array<{
  type: 'text';
  text: string;
  annotations: Array<{ type: 'speech_metadata'; speaker: string; style: string }>;
}> {
  const lines = script
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: Array<{
    type: 'text';
    text: string;
    annotations: Array<{ type: 'speech_metadata'; speaker: string; style: string }>;
  }> = [];

  for (const line of lines) {
    const m = line.match(/^([^:]+):\s+(.+)$/);
    if (m) {
      const candidate = m[1].trim();
      const matchedSpeaker =
        speakers.find((s) => s.toLowerCase() === candidate.toLowerCase()) || speakers[0];
      blocks.push({
        type: 'text',
        text: line,
        annotations: [
          {
            type: 'speech_metadata',
            speaker: matchedSpeaker,
            style,
          },
        ],
      });
    } else if (blocks.length > 0) {
      blocks[blocks.length - 1].text += ` ${line}`;
    } else {
      blocks.push({
        type: 'text',
        text: `${speakers[0]}: ${line}`,
        annotations: [
          {
            type: 'speech_metadata',
            speaker: speakers[0],
            style,
          },
        ],
      });
    }
  }

  return blocks;
}

async function synthesizeSingleWith38Model(
  audioAi: GoogleGenAI,
  model: string,
  text: string,
  style: string,
  voice: string
): Promise<TtsCacheEntry> {
  const interaction = await audioAi.interactions.create({
    model,
    input: [
      {
        type: 'text',
        text,
        annotations: [
          {
            type: 'speech_metadata',
            style,
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'en-US',
          voice,
        },
      ],
    },
    store: false,
  });

  const audioData = interaction.output_audio?.data;
  if (!audioData) {
    throw new Error(`${model} did not return audio data.`);
  }

  return {
    audioData,
    mimeType: interaction.output_audio?.mime_type || 'audio/wav',
    sampleRate: 24000,
    channels: 1,
    bitDepth: 16,
    mode: 'single',
    voices: [voice],
    model,
  };
}

async function synthesizeWithGemini38(
  audioAi: GoogleGenAI,
  dialogue: { isDialogue: boolean; speakers: [string, string] | null; script: string },
  isElementary: boolean
): Promise<TtsCacheEntry> {
  const style = isElementary ? ELEMENTARY_STYLE : MIDDLE_SCHOOL_STYLE;
  const singleVoice = isElementary ? 'Puck' : 'Kore';

  // Try multi-speaker Gemini 3.8 Flash TTS for two-speaker dialogues if not in cooldown
  if (dialogue.isDialogue && dialogue.speakers && !isModelInCooldown(TTS_38_MULTI_MODEL)) {
    const multiVoices: [string, string] = isElementary ? ['Zephyr', 'Puck'] : ['Kore', 'Charon'];
    try {
      const inputBlocks = build38DialogueInput(dialogue.script, dialogue.speakers, style);
      const interaction = await audioAi.interactions.create({
        model: TTS_38_MULTI_MODEL,
        input: inputBlocks,
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: {
            speakers: [
              { speaker: dialogue.speakers[0], voice: multiVoices[0] },
              { speaker: dialogue.speakers[1], voice: multiVoices[1] },
            ],
          },
        },
        store: false,
      });

      const audioData = interaction.output_audio?.data;
      if (audioData) {
        return {
          audioData,
          mimeType: interaction.output_audio?.mime_type || 'audio/wav',
          sampleRate: 24000,
          channels: 1,
          bitDepth: 16,
          mode: 'multi',
          voices: multiVoices,
          model: TTS_38_MULTI_MODEL,
        };
      }
    } catch (err: unknown) {
      const status = getErrorStatus(err);
      if (status === 429) {
        setModelCooldownFromError(TTS_38_MULTI_MODEL, err);
      }
      // Fall through to single-speaker Gemini 3.8 models
    }
  }

  let lastErr: unknown;
  for (const model of [TTS_38_LITE_MODEL, TTS_38_MULTI_MODEL]) {
    if (isModelInCooldown(model)) continue;
    try {
      return await synthesizeSingleWith38Model(
        audioAi,
        model,
        dialogue.script,
        style,
        singleVoice
      );
    } catch (err: unknown) {
      lastErr = err;
      const status = getErrorStatus(err);
      if (status === 429) {
        setModelCooldownFromError(model, err);
        continue;
      }
      throw err;
    }
  }

  if (lastErr) throw lastErr;
  const quotaErr = new Error('All Gemini 3.8 TTS models in quota cooldown') as Error & {
    status?: number;
  };
  quotaErr.status = 429;
  throw quotaErr;
}

const app = express();
app.use(express.static(path.resolve(import.meta.dirname, 'public')));
app.use(express.json({ limit: '64kb' }));

app.options('/api/tts', (_req: Request, res: Response) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.status(204).end();
});

app.post('/api/tts', async (req: Request, res: Response) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  const ai = getGeminiClient();
  const audioAi = getAudioAiClient();
  if (!ai || !audioAi) {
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
  const cacheKey = `v6:${levelBucket}:${dialogue.isDialogue ? 'multi' : 'single'}:${
    dialogue.speakers ? dialogue.speakers.join('|') : '-'
  }:${dialogue.script}`;

  const cached = ttsCache.get(cacheKey);
  if (cached) {
    res.json({ ...cached, cached: true });
    return;
  }

  try {
    let entry: TtsCacheEntry | null = null;

    if (!isModelInCooldown(TTS_MODEL)) {
      try {
        const singleSpeechConfig = {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: isElementary ? 'Puck' : 'Kore',
            },
          },
        };

        const speechConfig =
          dialogue.isDialogue && dialogue.speakers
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
            : singleSpeechConfig;

        const fullPrompt = dialogue.isDialogue
          ? `${instructionPrompt}\n${dialogue.script}`
          : `${instructionPrompt}${dialogue.script}`;

        let usedMultiSpeaker = Boolean(dialogue.isDialogue && dialogue.speakers);
        let response;
        try {
          response = await generateTtsWithRetry(ai, {
            model: TTS_MODEL,
            contents: [{ parts: [{ text: fullPrompt }] }],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig,
            },
          });
        } catch (innerErr: unknown) {
          const innerStatus = getErrorStatus(innerErr);
          if (usedMultiSpeaker && innerStatus === 400) {
            usedMultiSpeaker = false;
            response = await generateTtsWithRetry(ai, {
              model: TTS_MODEL,
              contents: [{ parts: [{ text: `${instructionPrompt}${dialogue.script}` }] }],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: singleSpeechConfig,
              },
            });
          } else {
            throw innerErr;
          }
        }

        const parts = response.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find((p) => p.inlineData?.data);
        const inlineData = audioPart?.inlineData;

        if (inlineData?.data) {
          const mimeType = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
          const sampleRate = parseSampleRate(mimeType);
          const voices = usedMultiSpeaker
            ? isElementary
              ? ['Aoede', 'Puck']
              : ['Kore', 'Charon']
            : [isElementary ? 'Puck' : 'Kore'];

          entry = {
            audioData: inlineData.data,
            mimeType,
            sampleRate,
            channels: 1,
            bitDepth: 16,
            mode: usedMultiSpeaker ? 'multi' : 'single',
            voices,
            model: TTS_MODEL,
          };
        }
      } catch (primaryErr: unknown) {
        const primaryStatus = getErrorStatus(primaryErr);
        if (primaryStatus === 429) {
          setModelCooldownFromError(TTS_MODEL, primaryErr);
          console.warn(
            `[TTS Fallback] ${TTS_MODEL} quota exhausted (429); switching to ${TTS_38_LITE_MODEL}.`
          );
        } else {
          console.warn(
            `[TTS Fallback] ${TTS_MODEL} error (${primaryStatus ?? 'unknown'}); trying ${TTS_38_LITE_MODEL}.`
          );
        }
      }
    }

    if (!entry) {
      entry = await synthesizeWithGemini38(audioAi, dialogue, isElementary);
    }

    setCachedTts(cacheKey, entry);
    res.json({ ...entry, cached: false });
  } catch (err: unknown) {
    const status = getErrorStatus(err);

    if (status === 429) {
      console.warn('[TTS Quota] All Gemini TTS models currently rate-limited (429).');
      res.status(429).json({
        error:
          'Günlük ücretsiz seslendirme kotası doldu. Lütfen Ayarlar > Gizli Anahtarlar (Settings > Secrets) bölümünden ücretli Gemini API anahtarı ekleyin veya daha sonra tekrar deneyin.',
      });
      return;
    }

    console.error('[TTS API Error]', status ?? 'unknown', (err as Error)?.message || err);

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
