'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Building2, BedDouble, Phone, CalendarDays, X, MessageCircle } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

export default function MobileBar() {
  const pathname = usePathname();
  const { activeProperties } = useCms();
  const [callSheetOpen, setCallSheetOpen] = useState(false);

  return (
    <>
      {callSheetOpen && (
        <div
          className="mp-mobile-call-backdrop"
          onClick={() => setCallSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Select Hotel Reception Desk"
        >
          <div
            className="mp-mobile-call-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mp-call-sheet-head">
              <div>
                <span className="mp-call-sheet-eyebrow">24×7 DIRECT FRONT DESKS</span>
                <strong>Choose Hotel Reception</strong>
              </div>
              <button
                type="button"
                className="mp-call-sheet-close"
                onClick={() => setCallSheetOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mp-call-sheet-list">
              {activeProperties.map((prop) => {
                const cleanTel = prop.phone.replace(/\s/g, '');
                const waUrl = `https://wa.me/${prop.whatsapp}?text=${encodeURIComponent(
                  `Hello ${prop.shortName}, I would like to enquire about room availability.`
                )}`;
                return (
                  <div key={prop.id} className="mp-call-sheet-item">
                    <div className="mp-call-sheet-info">
                      <span className="mp-sublink-code">{prop.code}</span>
                      <strong>{prop.shortName}</strong>
                      <small>{prop.branchArea}</small>
                    </div>
                    <div className="mp-call-sheet-btns">
                      <a
                        href={`tel:${cleanTel}`}
                        className="mp-sheet-btn gold"
                        onClick={() => setCallSheetOpen(false)}
                      >
                        <Phone size={14} />
                        <span>Call</span>
                      </a>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-sheet-btn outline"
                        onClick={() => setCallSheetOpen(false)}
                      >
                        <MessageCircle size={14} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav className="mp-sticky-mobile-bar" aria-label="Mobile sticky navigation">
        <Link
          href="/"
          className={`mp-mobile-tab ${pathname === '/' ? 'active' : ''}`}
          onClick={() => setCallSheetOpen(false)}
        >
          <Home size={18} />
          <span>Home</span>
        </Link>

        <Link
          href="/properties"
          className={`mp-mobile-tab ${pathname?.startsWith('/properties') ? 'active' : ''}`}
          onClick={() => setCallSheetOpen(false)}
        >
          <Building2 size={18} />
          <span>Hotels</span>
        </Link>

        <Link
          href="/rooms"
          className={`mp-mobile-tab ${pathname?.startsWith('/rooms') ? 'active' : ''}`}
          onClick={() => setCallSheetOpen(false)}
        >
          <BedDouble size={18} />
          <span>Rooms</span>
        </Link>

        <button
          type="button"
          className={`mp-mobile-tab mp-mobile-tab-btn ${callSheetOpen ? 'active' : ''}`}
          onClick={() => setCallSheetOpen((v) => !v)}
        >
          <Phone size={18} />
          <span>Call</span>
        </button>

        <Link
          href="/booking"
          className={`mp-mobile-tab book-cta ${pathname?.startsWith('/booking') ? 'active' : ''}`}
          onClick={() => setCallSheetOpen(false)}
        >
          <CalendarDays size={18} />
          <span>Book</span>
        </Link>
      </nav>
    </>
  );
}
