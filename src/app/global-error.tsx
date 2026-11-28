'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#081225', color: '#fff', display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '480px' }}>
          <p style={{ color: '#F4C45E', letterSpacing: '0.15em', fontSize: '13px', fontWeight: 600 }}>500 · APPLICATION ERROR</p>
          <h1 style={{ fontSize: '28px', margin: '12px 0 16px' }}>Something went wrong.</h1>
          <p style={{ color: '#D5D0C7', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
            We apologize for the inconvenience. Please try refreshing or return to the homepage.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{ background: '#F4C45E', color: '#081225', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 600, cursor: 'pointer' }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{ color: '#fff', border: '1px solid rgba(244, 196, 94, 0.4)', padding: '10px 20px', borderRadius: '4px', textDecoration: 'none' }}
            >
              Return home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
