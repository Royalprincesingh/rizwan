'use client';

import { Phone, ArrowUp } from 'lucide-react';
import { hotel } from '@/data/hotel';
import { useState, useEffect } from 'react';

export default function FloatingConcierge() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const tel = hotel.phone.replace(/\s/g, '');

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="ref-floating-concierge" aria-label="Quick Actions">
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: 'var(--ref-deep-navy)',
            color: 'var(--ref-royal-gold)',
            border: '1px solid var(--ref-border-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(7, 19, 31, 0.25)',
            transition: 'transform 0.25s ease, background 0.25s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          <ArrowUp size={18} />
        </button>
      )}

      <a
        href={`tel:${tel}`}
        className="ref-concierge-pill"
        aria-label="Call Front Desk 24/7"
      >
        <span className="ref-concierge-pulse-dot" />
        <Phone size={14} color="var(--ref-royal-gold)" />
        <span>Front Desk 24/7</span>
      </a>
    </aside>
  );
}
