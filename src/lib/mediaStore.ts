import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { getFirebaseStorageBucket, getFirestoreDb } from '@/lib/firebaseAdmin';

const root = path.resolve(process.env.RIWAAZ_MEDIA_DIR || path.join(process.cwd(), 'storage', 'media'));
const mapFile = path.join(root, 'replacements.json');
const publicRoot = path.resolve(process.cwd(), 'public');

export const MAX_IMAGE = 8 * 1024 * 1024;

const mime: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
};

export function validAsset(asset: string): boolean {
  const rootIcons = ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'apple-touch-icon-precomposed.png'];
  return (
    (rootIcons.includes(asset) || /^(images|logo)\/[\w./ -]+$/i.test(asset)) &&
    asset.split('/').every((s) => s && s !== '.' && s !== '..') &&
    !!mime[path.extname(asset).slice(1).toLowerCase()]
  );
}

export function originalFile(asset: string): string | null {
  if (!validAsset(asset)) return null;
  const f = path.resolve(publicRoot, asset);
  return f.startsWith(publicRoot + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

export function listAssets(): string[] {
  const items: string[] = [];
  function walk(folder: string) {
    if (!fs.existsSync(folder)) return;
    for (const e of fs.readdirSync(folder, { withFileTypes: true })) {
      const p = path.join(folder, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) {
        const asset = path.relative(publicRoot, p).split(path.sep).join('/');
        if (validAsset(asset)) items.push(asset);
      }
    }
  }
  walk(path.join(publicRoot, 'images'));
  walk(path.join(publicRoot, 'logo'));
  for (const asset of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'apple-touch-icon-precomposed.png']) {
    if (originalFile(asset)) items.push(asset);
  }
  return items.sort();
}

export function readReplacements(): Record<string, string> {
  if (!fs.existsSync(mapFile)) return {};
  try {
    return JSON.parse(fs.readFileSync(mapFile, 'utf8'));
  } catch {
    return {};
  }
}

export async function syncReplacementsFromFirestore(): Promise<Record<string, string>> {
  const db = getFirestoreDb();
  if (db) {
    try {
      const snap = await db.collection('hotel_riwaaz_media').doc('replacements').get();
      if (snap.exists) {
        const data = snap.data() as Record<string, string>;
        if (data && typeof data === 'object') {
          fs.mkdirSync(root, { recursive: true });
          fs.writeFileSync(mapFile, JSON.stringify(data, null, 2), { mode: 0o600 });
          return data;
        }
      }
    } catch (err) {
      console.warn('Firestore replacements read failed:', err);
    }
  }
  return readReplacements();
}

export function setReplacement(asset: string, id: string | null): void {
  if (!originalFile(asset)) throw Error('Unknown website image');
  if (id && !uploadedFile(id)) throw Error('Unknown uploaded image');

  const next = readReplacements();
  if (id) next[asset] = id;
  else delete next[asset];

  fs.mkdirSync(root, { recursive: true });
  const tmp = mapFile + '.' + randomUUID() + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, mapFile);

  // Sync to Firestore in background
  const db = getFirestoreDb();
  if (db) {
    db.collection('hotel_riwaaz_media').doc('replacements').set(next).catch((err) => {
      console.warn('Firestore replacements sync error:', err);
    });
  }
}

export function detectImage(b: Buffer): string | null {
  if (b.length < 12) return null;
  if (b[0] === 255 && b[1] === 216 && b[2] === 255) return 'jpg';
  if (b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

export function saveImage(b: Buffer): string {
  if (!b.length || b.length > MAX_IMAGE) throw Error('Images must be at most 8 MB');
  const ext = detectImage(b);
  if (!ext) throw Error('Only JPG, PNG and WebP images are accepted');

  const id = randomUUID() + '.' + ext;
  fs.mkdirSync(root, { recursive: true });
  fs.writeFileSync(path.join(root, id), b, { flag: 'wx', mode: 0o600 });

  // Upload to Firebase Cloud Storage if available
  const bucket = getFirebaseStorageBucket();
  if (bucket) {
    const file = bucket.file(`media/${id}`);
    file
      .save(b, {
        contentType: mime[ext] || 'application/octet-stream',
        metadata: {
          cacheControl: 'public, max-age=31536000',
        },
      })
      .catch((err) => {
        console.warn('Firebase Cloud Storage upload warning:', err);
      });
  }

  return id;
}

export function uploadedFile(id: string): string | null {
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.(jpg|png|webp)$/.test(id)) return null;
  const f = path.join(root, id);
  return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

export function imageResponse(file: string, immutable = false): Response {
  const ext = path.extname(file).slice(1).toLowerCase();
  return new Response(new Uint8Array(fs.readFileSync(file)), {
    headers: {
      'Content-Type': mime[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'public, no-cache',
    },
  });
}
