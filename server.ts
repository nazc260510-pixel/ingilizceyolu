import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.PORT || 3000);
const MAX_SERVER_CACHE_ENTRIES = 500;
const MAX_CHUNK_CHARS = 220;

const VOICE_TO_LANG: Record<string, 'en-US' | 'en-GB'> = {
  Joanna: 'en-US',
  Ivy: 'en-US',
  Amy: 'en-GB',
  Matthew: 'en-GB',
  Brian: 'en-GB',
};

const mp3Cache = new Map<string, Buffer>();

function storeInCache(key: string, buffer: Buffer): void {
  if (mp3Cache.size >= MAX_SERVER_CACHE_ENTRIES) {
    const oldestKey = mp3Cache.keys().next().value;
    if (oldestKey !== undefined) {
      mp3Cache.delete(oldestKey);
    }
  }
  mp3Cache.set(key, buffer);
}

const app = express();

// CORS-enabled MP3 TTS proxy (no API key, no daily quota, no Referer sent upstream)
app.use('/api/neural-tts', (req: Request, res: Response, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.get('/api/neural-tts', async (req: Request, res: Response) => {
  try {
    const rawVoice = typeof req.query.voice === 'string' ? req.query.voice.trim() : 'Joanna';
    const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';

    if (!rawText) {
      res.status(400).json({ error: 'Metin boş olamaz.' });
      return;
    }

    if (rawText.length > MAX_CHUNK_CHARS) {
      res.status(400).json({ error: `Metin parçası çok uzun (max ${MAX_CHUNK_CHARS} karakter).` });
      return;
    }

    const lang = VOICE_TO_LANG[rawVoice] ?? 'en-US';
    const cacheKey = `${lang}:${rawText}`;

    const cachedBuffer = mp3Cache.get(cacheKey);
    if (cachedBuffer) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.status(200).send(cachedBuffer);
      return;
    }

    // Build fixed Google Translate MP3 URL (no Referer header, avoids upstream 404)
    const upstreamUrl =
      'https://translate.google.com/translate_tts' +
      `?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(lang)}&q=${encodeURIComponent(rawText)}`;

    const upstream = await fetch(upstreamUrl, {
      method: 'GET',
      referrerPolicy: 'no-referrer',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });

    if (!upstream.ok) {
      res.status(upstream.status).json({
        error: `Ses servisi yanıt vermedi (HTTP ${upstream.status}).`,
      });
      return;
    }

    const arrayBuf = await upstream.arrayBuffer();
    const mp3Buffer = Buffer.from(arrayBuf);
    if (mp3Buffer.length === 0) {
      res.status(502).json({ error: 'Ses servisinden boş veri döndü.' });
      return;
    }

    storeInCache(cacheKey, mp3Buffer);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'MISS');
    res.status(200).send(mp3Buffer);
  } catch (err) {
    console.error('[Neural TTS Proxy Error]', err);
    res.status(502).json({ error: 'Ses sunucusuna bağlanılamadı.' });
  }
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
