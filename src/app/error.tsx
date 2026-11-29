'use client';

import { useEffect } from 'react';

export default function AppSegmentError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const msg = error?.message || '';
    if (
      error?.name === 'ChunkLoadError' ||
      /Loading chunk|Failed to fetch dynamically imported module|ChunkLoadError/i.test(msg)
    ) {
      if (typeof window !== 'undefined' && !sessionStorage.getItem('riwaaz_seg_reloaded')) {
        sessionStorage.setItem('riwaaz_seg_reloaded', '1');
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <section
      style={{
        minHeight: '65vh',
        display: 'grid',
        placeItems: 'center',
        padding: '48px 20px',
        background: '#091724',
        color: '#ffffff',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '460px' }}>
        <p style={{ color: '#EEC05E', fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em' }}>
          HOTEL RIWAAZ INN
        </p>
        <h2 style={{ fontSize: '30px', margin: '10px 0 14px' }}>Refreshing Page</h2>
        <p style={{ color: '#D5D0C7', fontSize: '14.5px', marginBottom: '22px' }}>
          Click below to load the updated page cleanly.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              background: '#EEC05E',
              color: '#091724',
              border: 'none',
              padding: '11px 22px',
              borderRadius: '8px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
          <button
            type="button"
            onClick={() => {
              window.location.href = '/';
            }}
            style={{
              background: 'transparent',
              color: '#ffffff',
              border: '1px solid rgba(238, 192, 94, 0.45)',
              padding: '11px 22px',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Home
          </button>
        </div>
      </div>
    </section>
  );
}
