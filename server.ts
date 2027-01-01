import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const MAX_QUESTION_CHARS = 600;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_TEXT_CHARS = 1200;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const requestBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestBuckets.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  requestBuckets.set(clientKey, timestamps);

  // Prevent unbounded growth
  if (requestBuckets.size > 500) {
    for (const [key, list] of requestBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        requestBuckets.delete(key);
      } else {
        requestBuckets.set(key, fresh);
      }
    }
  }
  return false;
}

function buildSystemInstruction(grade: number): string {
  const levelGuide =
    grade <= 2
      ? 'Öğrenci 2. sınıfa gidiyor (yaklaşık 7-8 yaş). Çok basit, neşeli, kısa cümleler kur; ağır dilbilgisi terimleri kullanma.'
      : grade <= 4
      ? 'Öğrenci ilkokul düzeyinde (3-4. sınıf). Basit, anlaşılır, sevecen bir anlatım ve günlük hayattan kolay örnekler kullan.'
      : grade <= 6
      ? 'Öğrenci ortaokul başlangıç düzeyinde (5-6. sınıf). Kuralları net ve sade formüllerle anlat, okul müfredatına uygun örnekler ver.'
      : 'Öğrenci 7-8. sınıf (LGS) düzeyinde. Net kurallar, kısa ipuçları, sınavda sık çıkan tuzaklara dikkat çeken örnekli açıklamalar yap.';

  return [
    'Sen İngilizce Akademi platformunda 2-8. sınıf öğrencilerine yardımcı olan güler yüzlü, sabırlı ve bilgili bir İngilizce öğretmenisin.',
    levelGuide,
    'Kurallar:',
    '- Cevabını mutlaka akıcı, sıcak ve anlaşılır Türkçe ile ver.',
    '- İngilizce kelime, cümle veya gramer sorularını en az 1-2 kısa İngilizce örnek cümle ve Türkçe çevirileriyle açıkla.',
    '- Gerekli yerlerde kelimenin veya yapının okunuşuna/kullanımına dair kısa ipucu ver.',
    '- Cevabını düzenli, kısa ve okunması kolay tut (kısa paragraflar, madde işaretleri ve **kalın** anahtar kelimeler kullanabilirsin).',
    '- Öğrenci İngilizce dışı bir konuda soru sorarsa nazikçe İngilizce öğrenmeye yönlendir.',
    '- Tüm içerik çocuklar ve öğrenciler için tamamen güvenli ve eğitici olmalıdır.',
  ].join('\n');
}

function extractApiErrorInfo(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err || '');
  const upper = rawMessage.toUpperCase();

  if (upper.includes('API_KEY_INVALID') || upper.includes('PERMISSION_DENIED') || upper.includes('403')) {
    return {
      status: 403,
      message:
        'Yapay zekâ API anahtarı geçersiz veya yetkisiz görünüyor. Lütfen Settings > Secrets panelinden GEMINI_API_KEY ayarını kontrol edin.',
    };
  }
  if (upper.includes('RESOURCE_EXHAUSTED') || upper.includes('429') || upper.includes('QUOTA')) {
    return {
      status: 429,
      message:
        'Şu anda yoğunluk nedeniyle kullanım limitine ulaşıldı. Lütfen kısa bir süre sonra tekrar deneyin.',
    };
  }
  if (upper.includes('NOT_FOUND') || upper.includes('404')) {
    return {
      status: 502,
      message: 'Seçilen yapay zekâ modeline şu anda ulaşılamadı. Lütfen biraz sonra tekrar deneyin.',
    };
  }
  return {
    status: 502,
    message: 'Yapay zekâ servisinden yanıt alınamadı. Lütfen bağlantınızı kontrol edip tekrar deneyin.',
  };
}

interface IncomingHistoryItem {
  role?: unknown;
  text?: unknown;
}

const app = express();
app.use(express.json({ limit: '16kb' }));

app.use('/api/ask-ai', (req: Request, res: Response, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.post('/api/ask-ai', async (req: Request, res: Response) => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({
      error:
        'Yapay zekâ servisi henüz yapılandırılmamış. Lütfen Settings > Secrets panelinden GEMINI_API_KEY ekleyin.',
    });
    return;
  }

  const clientKey =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
      : '') ||
    req.socket.remoteAddress ||
    'unknown';

  if (isRateLimited(clientKey)) {
    res.status(429).json({
      error: 'Çok hızlı soru gönderildi. Lütfen birkaç saniye bekleyip tekrar deneyin.',
    });
    return;
  }

  const body = req.body as {
    question?: unknown;
    grade?: unknown;
    history?: unknown;
  };

  if (typeof body?.question !== 'string') {
    res.status(400).json({ error: 'Lütfen bir İngilizce sorusu yazın.' });
    return;
  }

  const question = body.question.trim();
  if (!question) {
    res.status(400).json({ error: 'Soru alanı boş bırakılamaz.' });
    return;
  }
  if (question.length > MAX_QUESTION_CHARS) {
    res.status(400).json({
      error: `Sorunuz en fazla ${MAX_QUESTION_CHARS} karakter olabilir.`,
    });
    return;
  }

  const rawGrade = Number(body.grade);
  const grade = Number.isInteger(rawGrade) && rawGrade >= 2 && rawGrade <= 8 ? rawGrade : 5;

  const historyLines: string[] = [];
  if (Array.isArray(body.history)) {
    const recent = (body.history as IncomingHistoryItem[]).slice(-MAX_HISTORY_ITEMS);
    for (const item of recent) {
      if (!item || typeof item.text !== 'string') continue;
      const roleLabel = item.role === 'assistant' ? 'Öğretmen' : item.role === 'user' ? 'Öğrenci' : '';
      if (!roleLabel) continue;
      const text = item.text.trim().slice(0, MAX_HISTORY_TEXT_CHARS);
      if (text) {
        historyLines.push(`${roleLabel}: ${text}`);
      }
    }
  }

  const promptInput =
    historyLines.length > 0
      ? `Önceki konuşma özeti:\n${historyLines.join('\n')}\n\nÖğrencinin yeni sorusu (${grade}. Sınıf): ${question}`
      : `Öğrencinin sorusu (${grade}. Sınıf): ${question}`;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptInput,
      system_instruction: buildSystemInstruction(grade),
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({
        error: 'Yapay zekâdan boş bir yanıt döndü. Lütfen sorunuzu biraz daha açık yazıp tekrar deneyin.',
      });
      return;
    }

    res.status(200).json({ answer });
  } catch (err) {
    console.error('[Ask AI Gemini Error]', err);
    const { status, message } = extractApiErrorInfo(err);
    res.status(status).json({ error: message });
  }
});

app.get('/blogger-tam-ekran-tema.xml', (_req: Request, res: Response) => {
  const filePath = path.resolve(import.meta.dirname, 'public', 'blogger-tam-ekran-tema.xml');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="blogger-tam-ekran-tema.xml"');
  res.sendFile(filePath);
});

app.use(express.static(path.resolve(import.meta.dirname, 'public')));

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
