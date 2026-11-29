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
      .catch(() => { if (mounted) setCmsLoadFailed(true); })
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
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextDb),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        throw new Error(result.error || 'CMS save failed (HTTP ' + res.status + ')');
      }
      const saved = (await res.json()) as CmsDatabase;
      setDb(saved);
    } catch (err) {
      console.error('Failed to persist CMS changes:', err);
      setCmsSaveError(err instanceof Error ? err.message : 'Unable to save CMS changes');
      const latest = await fetch('/api/cms',{cache:'no-store'}).catch(()=>null);
      if(latest?.ok) setDb(await latest.json());
      throw err;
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
