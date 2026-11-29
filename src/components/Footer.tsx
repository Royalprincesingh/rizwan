'use client';

import Link from 'next/link';
import { ArrowUp, MapPin, Camera, Phone, Navigation, Shield, Mail } from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { hotel } from '@/data/hotel';

export default function Footer() {
  const { db, activeProperties } = useCms();
  const year = new Date().getFullYear();
  const tel = db.brandContent.centralSupportPhone.replace(/\s/g, '');

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="ref-site-footer">
      <div className="ref-footer-shell">
        <div className="ref-footer-grid">
          {/* Column 1: Brand Identity */}
          <div className="ref-footer-brand-col">
            <Link href="/" className="ref-footer-brand-link">
              <div className="ref-monogram">
                <span>R</span>
              </div>
              <div className="ref-brand-text">
                <span className="ref-brand-title">{db.brandContent.brandName}</span>
                <span className="ref-brand-sub">{db.brandContent.headerSubtitle}</span>
              </div>
            </Link>

            <p className="ref-footer-desc">
              One trusted Lucknow hospitality brand across two prime addresses — unified direct
              booking, transparent tariffs, and signature Awadhi warmth at every property.
            </p>

            <div className="ref-footer-socials">
              <a
                href={hotel.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="ref-footer-social-btn"
              >
                <Camera size={16} />
              </a>
              <a
                href={`tel:${tel}`}
                aria-label="Call Central Reservations"
                className="ref-footer-social-btn"
              >
                <Phone size={16} />
              </a>
              <a
                href={`mailto:${activeProperties[0]?.email || 'reservations@hotelriwaazinn.com'}`}
                aria-label="Email Support"
                className="ref-footer-social-btn"
              >
                <Mail size={16} />
              </a>
              <Link
                href="/properties"
                aria-label="All Locations"
                className="ref-footer-social-btn"
              >
                <Navigation size={16} />
              </Link>
            </div>
          </div>

          {/* Column 2: Our Lucknow Hotels */}
          <div className="ref-footer-col">
            <h4 className="ref-footer-heading">OUR LUCKNOW HOTELS</h4>
            <ul className="ref-footer-links">
              {activeProperties.map((prop) => (
                <li key={prop.id}>
                  <Link href={`/properties/${prop.slug}`}>
                    <MapPin size={14} className="ref-footer-link-icon" />
                    <span>{prop.shortName}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/properties">Compare Both Hotels &rarr;</Link>
              </li>
              <li>
                <Link href="/booking?mode=compare">Unified Multi-Hotel Booking</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="ref-footer-col">
            <h4 className="ref-footer-heading">QUICK NAVIGATION</h4>
            <ul className="ref-footer-links">
              <li>
                <Link href="/rooms">Rooms &amp; Suites</Link>
              </li>
              <li>
                <Link href="/amenities">Amenities &amp; Dining</Link>
              </li>
              <li>
                <Link href="/gallery">Photo Gallery</Link>
              </li>
              <li>
                <Link href="/about">About Hotel Riwaaz Inn</Link>
              </li>
              <li>
                <Link href="/contact">Contact &amp; Directions</Link>
              </li>
              <li>
                <Link href="/faq">FAQs &amp; Stay Policies</Link>
              </li>
              <li>
                <Link href="/admin">
                  <Shield size={13} className="ref-footer-link-icon" />
                  <span>Admin CMS Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Reception Desks */}
          <div className="ref-footer-col">
            <h4 className="ref-footer-heading">24×7 FRONT DESKS</h4>
            <div className="ref-footer-desks">
              {activeProperties.map((prop) => (
                <div key={prop.id} className="ref-footer-desk-card">
                  <span className="ref-footer-desk-title">{prop.shortName}</span>
                  <span className="ref-footer-desk-area">{prop.branchArea}</span>
                  <a href={`tel:${prop.phone.replace(/\s/g, '')}`} className="ref-footer-desk-tel">
                    <Phone size={12} />
                    <span>{prop.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ref-footer-bottom">
          <span>
            &copy; {year} Hotel Riwaaz Inn, Lucknow &middot; Official Multi-Property Website. All
            rights reserved.
          </span>
          <button type="button" onClick={scrollToTop} className="ref-footer-top-btn">
            <ArrowUp size={14} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
