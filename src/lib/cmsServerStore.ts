import fs from 'node:fs';
import path from 'node:path';
import { CmsDatabase, initialCmsDatabase } from '@/data/multiPropertyData';
import { getFirestoreDb } from '@/lib/firebaseAdmin';

const STORE_FILE =
  process.env.RIWAAZ_CMS_FILE || path.join(process.cwd(), 'src', 'data', 'cms-runtime.json');

const FIRESTORE_COLLECTION = 'hotel_riwaaz_cms';
const FIRESTORE_DOC = 'runtime_database';

export function normalizeCmsDb(raw: Partial<CmsDatabase> | null | undefined): CmsDatabase {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(initialCmsDatabase);
  }
  return {
    brandContent: {
      ...initialCmsDatabase.brandContent,
      ...(raw.brandContent || {}),
    },
    properties: Array.isArray(raw.properties)
      ? raw.properties
      : structuredClone(initialCmsDatabase.properties),
    offers: Array.isArray(raw.offers)
      ? raw.offers
      : structuredClone(initialCmsDatabase.offers),
    bookings: Array.isArray(raw.bookings)
      ? raw.bookings
      : structuredClone(initialCmsDatabase.bookings),
    customers: Array.isArray(raw.customers)
      ? raw.customers
      : structuredClone(initialCmsDatabase.customers),
  };
}

export function readLocalCmsStore(): CmsDatabase {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
      return normalizeCmsDb(parsed);
    }
  } catch (err) {
    console.error('Unable to read existing local CMS store:', err);
  }
  return structuredClone(initialCmsDatabase);
}

export function writeLocalCmsStore(nextDb: CmsDatabase): CmsDatabase {
  const normalized = normalizeCmsDb(nextDb);
  try {
    fs.mkdirSync(path.dirname(STORE_FILE), { recursive: true });
    const temporary = STORE_FILE + '.tmp';
    fs.writeFileSync(temporary, JSON.stringify(normalized, null, 2), {
      encoding: 'utf8',
      mode: 0o600,
    });
    fs.renameSync(temporary, STORE_FILE);
  } catch (err) {
    console.error('Failed to persist local CMS runtime JSON:', err);
  }
  return normalized;
}

export async function readCmsStore(): Promise<CmsDatabase> {
  const db = getFirestoreDb();
  if (db) {
    try {
      const docSnap = await db.collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOC).get();
      if (docSnap.exists) {
        const data = docSnap.data() as Partial<CmsDatabase>;
        return normalizeCmsDb(data);
      }
      // If doc does not exist yet in Firestore, seed it with initial/local database
      const initial = readLocalCmsStore();
      await db.collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOC).set(initial);
      return initial;
    } catch (err) {
      console.warn('Firestore CMS read failed, falling back to local store:', err);
    }
  }

  return readLocalCmsStore();
}

export async function writeCmsStore(nextDb: CmsDatabase): Promise<CmsDatabase> {
  const normalized = normalizeCmsDb(nextDb);

  const db = getFirestoreDb();
  if (db) {
    try {
      await db.collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOC).set(normalized);
    } catch (err) {
      console.warn('Firestore CMS write failed, persisting to local store:', err);
    }
  }

  // Also persist locally for fast local reads and redundancy
  writeLocalCmsStore(normalized);
  return normalized;
}
