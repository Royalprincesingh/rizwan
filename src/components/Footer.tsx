'use client';

import Link from 'next/link';
import { ArrowUp, MapPin, Camera, Phone, Mail, Navigation, Heart } from 'lucide-react';
import { hotel } from '@/data/hotel';

export default function Footer() {
  const year = new Date().getFullYear();
  const tel = hotel.phone.replace(/\s/g, '');

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ backgroundColor: 'var(--ref-deep-navy)', color: '#fff', borderTop: '1px solid rgba(231, 214, 174, 0.2)' }}>
      <div className="footer-grid shell" style={{ padding: '80px 0 60px' }}>
        {/* Brand Column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div className="ref-monogram">
              <span>R</span>
            </div>
            <div className="ref-brand-text">
              <span className="ref-brand-title">HOTEL RIWAAZ INN</span>
              <span className="ref-brand-sub">LUCKNOW · SITAPUR ROAD</span>
            </div>
          </div>
          <p style={{ color: '#D5D0C7', fontSize: '14px', lineHeight: '1.7', maxWidth: '320px' }}>
            A welcoming stay in Lucknow blending modern comfort with timeless hospitality. Your
            comfort and peace of mind come first.
          </p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
            <a
              href={hotel.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid rgba(244, 196, 94, 0.4)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--ref-royal-gold)',
              }}
            >
              <Camera size={16} />
            </a>
            <a
              href={`tel:${tel}`}
              aria-label="Phone"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid rgba(244, 196, 94, 0.4)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--ref-royal-gold)',
              }}
            >
              <Phone size={16} />
            </a>
            <a
              href={hotel.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Directions"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid rgba(244, 196, 94, 0.4)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--ref-royal-gold)',
              }}
            >
              <Navigation size={16} />
            </a>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <p className="eyebrow" style={{ color: 'var(--ref-royal-gold)' }}>EXPLORE</p>
          <Link href="/about">About Us</Link>
          <Link href="/rooms">Rooms & Suites</Link>
          <Link href="/amenities">Amenities & Facilities</Link>
          <Link href="/gallery">Photo Gallery</Link>
          <Link href="/explore-lucknow">Explore Lucknow Guide</Link>
        </div>

        {/* Plan & Policies */}
        <div>
          <p className="eyebrow" style={{ color: 'var(--ref-royal-gold)' }}>PLAN YOUR STAY</p>
          <Link href="/booking">Book Your Stay</Link>
          <Link href="/contact">Contact & Location</Link>
          <Link href="/faq">FAQs & Hotel Policies</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <a href={hotel.directionsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={14} className="inline mr-1 text-gold" /> Get Directions
          </a>
        </div>

        {/* Contact Information */}
        <div>
          <p className="eyebrow" style={{ color: 'var(--ref-royal-gold)' }}>VERIFIED CONTACT</p>
          <p style={{ color: '#D5D0C7', fontSize: '13px', lineHeight: '1.6', marginBottom: '14px' }}>
            {hotel.address}
          </p>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>
            <strong style={{ color: 'var(--ref-royal-gold)' }}>Phone: </strong>
            <a href={`tel:${tel}`} style={{ color: '#fff' }}>{hotel.phone}</a>
          </p>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>
            <strong style={{ color: 'var(--ref-royal-gold)' }}>Secondary: </strong>
            <a href={`tel:${hotel.secondaryPhone.replace(/\s/g, '')}`} style={{ color: '#fff' }}>
              {hotel.secondaryPhone}
            </a>
          </p>
          <p style={{ fontSize: '14px' }}>
            <strong style={{ color: 'var(--ref-royal-gold)' }}>Email: </strong>
            <a href={`mailto:${hotel.email}`} style={{ color: '#fff' }}>{hotel.email}</a>
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="copyright shell" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', padding: '24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#A3A3A3', fontSize: '12px' }}>
          © {year} Hotel Riwaaz Inn, Lucknow. All rights reserved.
        </span>
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ref-royal-gold)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          <ArrowUp size={15} /> Back to top
        </button>
      </div>
    </footer>
  );
}
