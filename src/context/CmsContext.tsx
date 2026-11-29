'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  BookingRecord,
  CmsDatabase,
  HotelProperty,
  initialCmsDatabase,
} from '@/data/multiPropertyData';

interface CmsContextValue {
  db: CmsDatabase;
  activeProperties: HotelProperty[];
  isHydrated: boolean;
  saveDatabase: (nextDb: CmsDatabase) => Promise<void>;
  createBooking: (
    bookingInput: Omit<BookingRecord, 'id' | 'referenceCode' | 'createdAt'>
  ) => Promise<BookingRecord>;
  resetDatabase: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue>({
  db: initialCmsDatabase,
  activeProperties: initialCmsDatabase.properties.filter((p) => p.active),
  isHydrated: false,
  saveDatabase: async () => {},
  createBooking: async () => {
    throw new Error('CmsProvider not mounted');
  },
  resetDatabase: async () => {},
});

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<CmsDatabase>(initialCmsDatabase);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch('/api/cms', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Partial<CmsDatabase> | null) => {
        if (mounted && data && Array.isArray(data.properties) && data.properties.length > 0) {
          setDb({
            brandContent: {
              ...initialCmsDatabase.brandContent,
              ...(data.brandContent || {}),
            },
            properties: data.properties,
            offers: Array.isArray(data.offers) ? data.offers : initialCmsDatabase.offers,
            bookings: Array.isArray(data.bookings) ? data.bookings : initialCmsDatabase.bookings,
            customers: Array.isArray(data.customers)
              ? data.customers
              : initialCmsDatabase.customers,
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setIsHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const saveDatabase = useCallback(async (nextDb: CmsDatabase) => {
    setDb(nextDb);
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
    } catch (err) {
      console.error('Failed to persist CMS changes:', err);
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
    const res = await fetch('/api/cms', { method: 'DELETE' });
    if (res.ok) {
      const fresh = (await res.json()) as CmsDatabase;
      setDb(fresh);
    }
  }, []);

  const activeProperties = db.properties.filter((p) => p.active);

  return (
    <CmsContext.Provider
      value={{
        db,
        activeProperties,
        isHydrated,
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
