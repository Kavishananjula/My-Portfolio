import { put } from '@vercel/blob';
import formidable from 'formidable';
import { readFile } from 'node:fs/promises';

export const config = {
  api: {
    bodyParser: false,
  },
};

// Real value is set via the ADMIN_PASSWORD env var on Vercel; never hardcode it here.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme';

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const form = formidable({ maxFileSize: 10 * 1024 * 1024 });
    const [fields, files] = await form.parse(req);

    const password = Array.isArray(fields.password) ? fields.password[0] : fields.password;
    if (password !== ADMIN_PASSWORD) {
      res.status(403).json({ error: 'Invalid password' });
      return;
    }

    const fileField = files.image;
    const file = Array.isArray(fileField) ? fileField[0] : fileField;
    if (!file) {
      res.status(400).json({ error: 'No image provided' });
      return;
    }

    const buffer = await readFile(file.filepath);
    const ext = (file.originalFilename?.split('.').pop() || 'png').toLowerCase();
    const name = `img_${Date.now()}_${Math.random().toString(16).slice(2, 10)}.${ext}`;

    const blob = await put(name, buffer, {
      access: 'public',
      addRandomSuffix: false,
      contentType: file.mimetype || undefined,
    });

    res.status(200).json({ url: blob.url });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Upload failed' });
  }
}
