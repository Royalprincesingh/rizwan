'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  BookingRecord,
  CmsDatabase,
  HotelProperty,
  initialCmsDatabase,
} from '@/data/multiPropertyData';

import { publicProperty } from '@/lib/publicProperty';

interface CmsContextValue {
  db: CmsDatabase;
  activeProperties: HotelProperty[];
  isHydrated: boolean;
  cmsLoadFailed: boolean;
  cmsSaveError: string;
  saveDatabase: (nextDb: CmsDatabase) => Promise<void>;
  createBooking: (
    bookingInput: Omit<BookingRecord, 'id' | 'referenceCode' | 'createdAt'>
  ) => Promise<BookingRecord>;
  resetDatabase: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue>({
  db: initialCmsDatabase,
  activeProperties: initialCmsDatabase.properties.filter((p) => p.active).map(publicProperty),
  isHydrated: false,
  cmsLoadFailed: false,
  cmsSaveError: '',
  saveDatabase: async () => {},
  createBooking: async () => {
    throw new Error('CmsProvider not mounted');
  },
  resetDatabase: async () => {},
});

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<CmsDatabase>(initialCmsDatabase);
  const [isHydrated, setIsHydrated] = useState(false);
  const [cmsLoadFailed, setCmsLoadFailed] = useState(false);
  const [cmsSaveError, setCmsSaveError] = useState('');

  useEffect(() => {
    let mounted = true;
    fetch('/api/cms', { cache: 'no-store' })
      .then((res) => { if (!res.ok) throw new Error('CMS request failed'); return res.json(); })
      .then((data: Partial<CmsDatabase> | null) => {
        if (!data || !Array.isArray(data.properties)) throw new Error('Invalid CMS response');
        if (mounted) {
          setDb({
            brandContent: {
              ...initialCmsDatabase.brandContent,
              ...(data.brandContent || {}),
            },
            properties: data.properties,
            offers: Array.isArray(data.offers) ? data.offers : initialCmsDatabase.offers,
            bookings: Array.isArray(data.bookings) ? data.bookings : [],
            customers: Array.isArray(data.customers)
              ? data.customers
              : [],
          });
        }
      })
      .catch(() => {
        if (mounted) {
          const saved = typeof window !== 'undefined' ? localStorage.getItem('riwaaz_cms_database') : null;
          if (saved) {
            try {
              const parsed = JSON.parse(saved);
              if (parsed && Array.isArray(parsed.properties)) {
                setDb(parsed);
                return;
              }
            } catch {}
          }
          setDb(initialCmsDatabase);
        }
      })
      .finally(() => {
        if (mounted) setIsHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const saveDatabase = useCallback(async (nextDb: CmsDatabase) => {
    setCmsSaveError('');
    setDb(nextDb);
    if (typeof window !== 'undefined') {
      localStorage.setItem('riwaaz_cms_database', JSON.stringify(nextDb));
    }
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextDb),
      });
      if (res.ok) {
        const saved = (await res.json()) as CmsDatabase;
        setDb(saved);
      }
    } catch {
      // In static hosting, changes are persisted in browser storage
    }
  }, []);

  const createBooking = useCallback(
    async (bookingInput: Omit<BookingRecord, 'id' | 'referenceCode' | 'createdAt'>) => {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingInput),
      });
      if (!res.ok) {
        throw new Error('Could not complete booking');
      }
      const result = (await res.json()) as { booking: BookingRecord; db: CmsDatabase };
      if (result.db) {
        setDb(result.db);
      }
      return result.booking;
    },
    []
  );

  const resetDatabase = useCallback(async () => {
    setCmsSaveError('');
    try {
      const res = await fetch('/api/cms', { method: 'DELETE' });
      if (!res.ok) throw new Error('CMS reset failed (HTTP ' + res.status + ')');
      setDb(await res.json() as CmsDatabase);
    } catch (err) {
      setCmsSaveError(err instanceof Error ? err.message : 'Unable to reset CMS');
      throw err;
    }
  }, []);

  const activeProperties = db.properties.filter((p) => p.active).map(publicProperty);

  return (
    <CmsContext.Provider
      value={{
        db,
        activeProperties,
        isHydrated,
        cmsLoadFailed,
        cmsSaveError,
        saveDatabase,
        createBooking,
        resetDatabase,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return useContext(CmsContext);
}
