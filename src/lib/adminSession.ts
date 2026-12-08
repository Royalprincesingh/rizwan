import { createHmac, timingSafeEqual, createHash, randomBytes, scryptSync } from 'node:crypto';
import { cookies } from 'next/headers';
import fs from 'node:fs';
import path from 'node:path';
import { getFirestoreDb } from '@/lib/firebaseAdmin';

export const ADMIN_COOKIE = 'riwaaz_admin';
const ttl = 8 * 60 * 60; // 8 hours

const AUTH_FILE =
  process.env.RIWAAZ_AUTH_FILE || path.join(process.cwd(), 'src', 'data', 'admin-auth.json');

const FIRESTORE_AUTH_COLLECTION = 'hotel_riwaaz_admin';
const FIRESTORE_AUTH_DOC = 'auth_credentials';

const DEFAULT_FALLBACK_PASSWORD = 'admin123';

interface StoredAuth {
  salt: string;
  hash: string;
  updatedAt: string;
  sessionSecret: string;
}

let memoryAuthCache: StoredAuth | null = null;

function readLocalStoredAuth(): StoredAuth | null {
  if (memoryAuthCache) return memoryAuthCache;
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const raw = fs.readFileSync(AUTH_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
        memoryAuthCache = parsed as StoredAuth;
        return memoryAuthCache;
      }
    }
  } catch (err) {
    console.error('Error reading local admin auth store:', err);
  }
  return null;
}

function writeLocalStoredAuth(auth: StoredAuth): void {
  memoryAuthCache = auth;
  try {
    fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
    const tmp = AUTH_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(auth, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, AUTH_FILE);
  } catch (err) {
    console.warn('Failed to write local auth file:', err);
  }
}

export async function syncFirestoreAuth(): Promise<StoredAuth | null> {
  const db = getFirestoreDb();
  if (db) {
    try {
      const snap = await db.collection(FIRESTORE_AUTH_COLLECTION).doc(FIRESTORE_AUTH_DOC).get();
      if (snap.exists) {
        const data = snap.data() as Partial<StoredAuth>;
        if (data && typeof data.salt === 'string' && typeof data.hash === 'string') {
          const auth = data as StoredAuth;
          writeLocalStoredAuth(auth);
          return auth;
        }
      }
    } catch (err) {
      console.warn('Firestore admin auth read warning:', err);
    }
  }
  return readLocalStoredAuth();
}

async function persistAuth(auth: StoredAuth): Promise<void> {
  writeLocalStoredAuth(auth);

  const db = getFirestoreDb();
  if (db) {
    try {
      await db.collection(FIRESTORE_AUTH_COLLECTION).doc(FIRESTORE_AUTH_DOC).set(auth);
    } catch (err) {
      console.warn('Firestore admin auth write warning:', err);
    }
  }
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString('hex');
}

function getSessionSecret(): string {
  const stored = readLocalStoredAuth();
  if (stored?.sessionSecret) {
    return stored.sessionSecret;
  }
  return process.env.RIWAAZ_ADMIN_PASSWORD || 'riwaaz-admin-session-default-secret-salt-2026';
}

function equal(a: string, b: string): boolean {
  return timingSafeEqual(
    createHash('sha256').update(a).digest(),
    createHash('sha256').update(b).digest()
  );
}

export function hasCustomPassword(): boolean {
  return !!readLocalStoredAuth();
}

export function adminConfigured(): boolean {
  return true;
}

export async function verifyPasswordAsync(value: string): Promise<boolean> {
  if (!value || typeof value !== 'string') return false;

  await syncFirestoreAuth();
  const stored = readLocalStoredAuth();
  if (stored) {
    try {
      const computed = hashPassword(value, stored.salt);
      return timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(stored.hash, 'hex'));
    } catch {
      return false;
    }
  }

  const envPassword = process.env.RIWAAZ_ADMIN_PASSWORD || DEFAULT_FALLBACK_PASSWORD;
  return equal(value, envPassword);
}

export function verifyPassword(value: string): boolean {
  if (!value || typeof value !== 'string') return false;

  const stored = readLocalStoredAuth();
  if (stored) {
    try {
      const computed = hashPassword(value, stored.salt);
      return timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(stored.hash, 'hex'));
    } catch {
      return false;
    }
  }

  // Fallback to environment variable or default fallback password
  const envPassword = process.env.RIWAAZ_ADMIN_PASSWORD || DEFAULT_FALLBACK_PASSWORD;
  return equal(value, envPassword);
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const validCurrent = await verifyPasswordAsync(currentPassword);
  if (!validCurrent) {
    return { success: false, error: 'Current password is incorrect.' };
  }

  if (typeof newPassword !== 'string' || newPassword.length < 6) {
    return { success: false, error: 'New password must be at least 6 characters long.' };
  }

  if (newPassword.length > 128) {
    return { success: false, error: 'Password is too long (maximum 128 characters).' };
  }

  try {
    const salt = randomBytes(16).toString('hex');
    const hash = hashPassword(newPassword, salt);
    const existing = readLocalStoredAuth();
    const sessionSecret = existing?.sessionSecret || randomBytes(32).toString('hex');

    const auth: StoredAuth = {
      salt,
      hash,
      updatedAt: new Date().toISOString(),
      sessionSecret,
    };

    await persistAuth(auth);

    return { success: true };
  } catch (err) {
    console.error('Failed to change admin password:', err);
    return { success: false, error: 'Internal error updating password.' };
  }
}

function sign(exp: string, secret: string): string {
  return createHmac('sha256', secret).update('riwaaz-admin:' + exp).digest('hex');
}

export function makeSession(): string {
  const secret = getSessionSecret();
  const exp = String(Math.floor(Date.now() / 1000) + ttl);
  return exp + '.' + sign(exp, secret);
}

export function verifySession(value?: string): boolean {
  if (!value) return false;
  const secret = getSessionSecret();
  const [exp, sig, extra] = value.split('.');
  return (
    !extra &&
    /^\d+$/.test(exp || '') &&
    Number(exp) > Date.now() / 1000 &&
    !!sig &&
    equal(sig, sign(exp, secret))
  );
}

export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifySession(cookieStore.get(ADMIN_COOKIE)?.value);
}

export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  try {
    const originHost = new URL(origin).host;
    const reqHost = req.headers.get('host');
    const fwdHost = req.headers.get('x-forwarded-host');
    return originHost === reqHost || (!!fwdHost && originHost === fwdHost);
  } catch {
    return false;
  }
}

export const sessionOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: ttl,
};
