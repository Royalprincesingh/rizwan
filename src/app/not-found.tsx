import Link from 'next/link';
import { Home, CalendarDays } from 'lucide-react';

export default function NotFound() {
  return (
    <section
      style={{
        backgroundColor: 'var(--ref-deep-navy)',
        color: '#FFFFFF',
        minHeight: 'calc(100vh - 82px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage: 'radial-gradient(circle at center, rgba(244, 196, 94, 0.08) 0%, transparent 70%)',
      }}
    >
      <div style={{ maxWidth: '640px', margin: '0 auto', position: 'relative', zIndex: 5 }}>
        {/* Lotus Emblem */}
        <div className="ref-hero-lotus" style={{ justifyContent: 'center' }}>
          <span className="ref-lotus-line" />
          <svg
            width="36"
            height="26"
            viewBox="0 0 36 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 1C18 1 12.5 7 12.5 14.5C12.5 19 15.2 22 18 22C20.8 22 23.5 19 23.5 14.5C23.5 7 18 1 18 1Z"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 22C13.5 22 7 18.5 4.5 12C2.8 7 6.8 3.5 6.8 3.5C6.8 3.5 8.5 10 12.5 14.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 22C22.5 22 29 18.5 31.5 12C33.2 7 29.2 3.5 29.2 3.5C29.2 3.5 27.5 10 23.5 14.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 24.5C9 26.5 27 26.5 34 24.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="ref-lotus-line" />
        </div>

        <p className="eyebrow" style={{ color: 'var(--ref-royal-gold)', margin: '14px 0 8px' }}>
          404 · PAGE NOT FOUND
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
            color: '#FFFFFF',
            margin: '0 0 16px',
            lineHeight: 1.1,
          }}
        >
          This Path Has Wandered
        </h1>
        <p
          style={{
            fontSize: '16px',
            color: '#D5D0C7',
            lineHeight: 1.65,
            marginBottom: '32px',
          }}
        >
          The page you are looking for may have moved or no longer exists. Return to the Hotel Riwaaz
          Inn homepage or continue planning your stay in Lucknow.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <Link href="/" className="ref-hero-btn-primary">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link href="/rooms" className="ref-hero-btn-secondary">
            <CalendarDays size={16} />
            <span>Explore Rooms</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
