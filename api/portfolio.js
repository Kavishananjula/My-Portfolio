import { head, put } from '@vercel/blob';

const DATA_PATHNAME = 'portfolio.json';
// Real value is set via the ADMIN_PASSWORD env var on Vercel; never hardcode it here.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme';

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    try {
      const blob = await head(DATA_PATHNAME);
      const fileRes = await fetch(blob.url, { cache: 'no-store' });
      const text = await fileRes.text();
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send(text);
    } catch {
      res.setHeader('Content-Type', 'application/json');
      res.status(200).send('{}');
    }
    return;
  }

  if (req.method === 'POST') {
    try {
      const payload = await readJsonBody(req);
      if (!payload || typeof payload !== 'object' || !payload.data) {
        res.status(400).json({ error: 'Invalid payload' });
        return;
      }
      if (payload.password !== ADMIN_PASSWORD) {
        res.status(403).json({ error: 'Invalid password' });
        return;
      }
      await put(DATA_PATHNAME, JSON.stringify(payload.data), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        cacheControlMaxAge: 60,
      });
      res.status(200).json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Could not save file' });
    }
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
