'use client';

import { useEffect } from 'react';

export default function GlobalError({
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
      if (typeof window !== 'undefined' && !sessionStorage.getItem('riwaaz_chunk_reloaded')) {
        sessionStorage.setItem('riwaaz_chunk_reloaded', '1');
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#091724',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          minHeight: '100vh',
          padding: '2rem',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '480px' }}>
          <p
            style={{
              color: '#EEC05E',
              letterSpacing: '0.15em',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            HOTEL RIWAAZ INN · REFRESHING SESSION
          </p>
          <h1 style={{ fontSize: '28px', margin: '12px 0 16px' }}>Reloading Latest View</h1>
          <p style={{ color: '#D5D0C7', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
            The website was just updated. Click below to load the latest version cleanly.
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
              Reload Now
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = '/';
              }}
              style={{
                background: 'transparent',
                color: '#fff',
                border: '1px solid rgba(238, 192, 94, 0.45)',
                padding: '11px 22px',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Go to Homepage
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
