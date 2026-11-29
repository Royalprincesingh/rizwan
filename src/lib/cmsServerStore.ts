import fs from 'node:fs';
import path from 'node:path';
import { CmsDatabase, initialCmsDatabase } from '@/data/multiPropertyData';

const STORE_FILE = process.env.RIWAAZ_CMS_FILE || path.join(process.cwd(), 'src', 'data', 'cms-runtime.json');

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

export function readCmsStore(): CmsDatabase {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
      return normalizeCmsDb(parsed);
    }
  } catch (err) {
    console.error('Unable to read existing CMS store:', err);
    throw err;
  }
  return structuredClone(initialCmsDatabase);
}

export function writeCmsStore(nextDb: CmsDatabase): CmsDatabase {
  const normalized = normalizeCmsDb(nextDb);
  try {
    fs.mkdirSync(path.dirname(STORE_FILE), { recursive: true });
    const temporary = STORE_FILE + '.tmp';
    fs.writeFileSync(temporary, JSON.stringify(normalized, null, 2), {encoding:'utf8',mode:0o600});
    fs.renameSync(temporary, STORE_FILE);
  } catch (err) {
    console.error('Failed to persist CMS runtime JSON:', err);
    throw err;
  }
  return normalized;
}
