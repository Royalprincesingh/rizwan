import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import ReferenceBookingPanel from '@/components/ReferenceBookingPanel';
import ReferenceAmenitiesStrip from '@/components/ReferenceAmenitiesStrip';
import ReferenceCards from '@/components/ReferenceCards';
import RoomCards from '@/components/RoomCards';
import GalleryGrid from '@/components/GalleryGrid';
import Testimonials from '@/components/Testimonials';
import { hotel } from '@/data/hotel';
import { destinations } from '@/data/destinations';
import {
  CalendarDays,
  BedDouble,
  ArrowRight,
  PlayCircle,
  Wifi,
  AirVent,
  Zap,
  UtensilsCrossed,
  Tv,
  Bath,
  MapPin,
  Phone,
  Clock,
  Navigation,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hotel Riwaaz Inn, Lucknow | Stay in Comfort & Elegance',
  description:
    'Hotel Riwaaz Inn, Lucknow. A premium stay in the heart of Lucknow on Sitapur Road, blending modern comfort with timeless hospitality. Air conditioned rooms, high-speed Wi-Fi, on-site parking and 24/7 guest assistance.',
};

const verifiedFacilities = [
  {
    icon: AirVent,
    title: 'Air-Conditioned Rooms',
    desc: 'Individually controlled modern climate systems in every guest room.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Wi-Fi',
    desc: 'Complimentary high-speed internet throughout the hotel premises.',
  },
  {
    icon: Zap,
    title: '24/7 Power Backup',
    desc: 'Uninterrupted power generator backup for round-the-clock comfort.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food & Dining Service',
    desc: 'Delicious in-room food service with wholesome fresh preparation.',
  },
  {
    icon: Tv,
    title: 'LED Television',
    desc: 'Entertainment display mounted in each room with popular channels.',
  },
  {
    icon: Bath,
    title: 'Attached Private Bathroom',
    desc: 'Hygienic tiled bathrooms with continuous hot and cold water.',
  },
];

export default function HomePage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      {/* ====================================================================
          1. CINEMATIC HERO SECTION (Pixel-Perfect Match to Reference UI)
          ==================================================================== */}
      <section className="ref-hero" aria-label="Welcome to Hotel Riwaaz Inn">
        <div className="ref-hero-photo" aria-hidden="true" />
        <div className="ref-hero-curve" aria-hidden="true" />
        <div className="ref-hero-inner">
          <div className="ref-hero-lotus">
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

          <p className="ref-hero-welcome">Experience Timeless Hospitality at</p>
          <h1 className="ref-hero-title">Hotel Riwaaz Inn</h1>
          <div className="ref-hero-city"><span />LUCKNOW<span /></div>
          <p className="ref-hero-sub">Stay in Comfort & Elegance</p>
          <p className="ref-hero-desc">
            A premium stay in the heart of Lucknow, where modern comfort meets the city&apos;s rich
            heritage.
          </p>

          <div className="ref-hero-actions">
            <Link href="/rooms" className="ref-hero-btn-primary">
              <BedDouble size={19} />
              <span>Explore Rooms & Suites</span>
              <ArrowRight size={16} />
            </Link>

            <Link href="/gallery" className="ref-hero-btn-secondary">
              <PlayCircle size={19} />
              <span>Watch Hotel Tour</span>
            </Link>
          </div>

          <Image
            className="ref-hero-skyline ref-hero-skyline-image"
            src="/images/hero/bara-imambara-gold-v1.png"
            alt=""
            width={2172}
            height={724}
            aria-hidden="true"
            priority
          />
        </div>
      </section>

      <div className="home-after-hero">

      {/* ====================================================================
          2. FLOATING BOOKING PANEL (Overlapping Hero & Amenities)
          ==================================================================== */}
      <ReferenceBookingPanel />

      {/* ====================================================================
          3. AMENITIES HIGHLIGHT STRIP (4-Column Layout)
          ==================================================================== */}
      <ReferenceAmenitiesStrip />

      {/* ====================================================================
          4. THREE PREMIUM INTRODUCTION CARDS (About, Rooms, Gallery)
          ==================================================================== */}
      <ReferenceCards />

      {/* ====================================================================
          5. WELCOME & EDITORIAL STORY SECTION
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', paddingTop: '60px' }}>
        <div className="shell editorial">
          <div
            className="arch-image"
            role="img"
            aria-label="Hotel Riwaaz Inn Reception and Living Interior"
            style={{
              backgroundImage: "url('/images/editorial/hero-reception-desktop.webp')",
              borderRadius: '24px',
              minHeight: '520px',
            }}
          />
          <div className="editorial-copy">
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>AUTHENTIC HOSPITALITY</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)', fontSize: 'clamp(2.4rem, 4vw, 4rem)' }}>
              Experience Comfort, Feel at Home.
            </h2>
            <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.7', margin: '20px 0' }}>
              Located opposite BM Hospital on Sitapur Road, Hotel Riwaaz Inn is dedicated to providing
              a peaceful sanctuary for families, solo travellers, and corporate executives visiting
              Lucknow.
            </p>
            <div style={{ margin: '24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--ref-deep-navy)' }}>
                <CheckCircle2 size={18} color="var(--ref-royal-gold)" />
                <span>Strategically located on Sitapur Road with direct main road access</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--ref-deep-navy)' }}>
                <CheckCircle2 size={18} color="var(--ref-royal-gold)" />
                <span>Sanitized guest rooms with fresh linens and daily housekeeping</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--ref-deep-navy)' }}>
                <CheckCircle2 size={18} color="var(--ref-royal-gold)" />
                <span>24/7 dedicated reception desk and prompt room service</span>
              </div>
            </div>
            <Link
              href="/about"
              className="button dark"
              style={{
                backgroundColor: 'var(--ref-deep-navy)',
                color: '#fff',
                borderRadius: '8px',
                marginTop: '10px',
              }}
            >
              Learn More About Our Story →
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. ROOMS PREVIEW SECTION
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>CURATED ACCOMMODATION</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Rooms & Suites
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Explore our comfortable double bed rooms with warm wood finishes, private bathrooms,
              air conditioning and smart amenities.
            </p>
          </div>
          <RoomCards />
        </div>
      </section>

      {/* ====================================================================
          7. VERIFIED HOTEL FACILITIES GRID
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>VERIFIED FACILITIES</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Everything You Need for a Seamless Stay
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              All amenities below are fully available on-site and verified for your peace of mind.
            </p>
          </div>

          <div className="facility-grid" style={{ borderColor: 'var(--ref-border-gold)' }}>
            {verifiedFacilities.map((f, i) => {
              const Icon = f.icon;
              return (
                <article key={i} style={{ borderColor: 'var(--ref-border-gold)', padding: '36px' }}>
                  <Icon size={32} color="var(--ref-dark-gold)" style={{ marginBottom: '24px' }} />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                    {f.title}
                  </h3>
                  <p style={{ color: 'var(--ref-muted-text)', fontSize: '13px', lineHeight: '1.6' }}>
                    {f.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. PHOTO GALLERY SHOWCASE (Interactive Filter & Lightbox)
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="photo-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>VISUAL TOUR</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Real Photos Before You Arrive
              </h2>
            </div>
            <Link
              href="/gallery"
              className="button dark"
              style={{
                backgroundColor: 'var(--ref-deep-navy)',
                color: '#fff',
                borderRadius: '8px',
              }}
            >
              View Full Gallery →
            </Link>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* ====================================================================
          9. GUEST EXPERIENCES & REVIEWS
          ==================================================================== */}
      <Testimonials />

      {/* ====================================================================
          10. EXPLORE LUCKNOW (Destination Highlights)
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>THE CITY OF NAWABS</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Explore Lucknow
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Discover the historic monuments, world-famous Awadhi cuisine, and vibrant cultural markets of Lucknow.
            </p>
          </div>

          <div className="ref-destination-grid">
            {destinations.slice(0, 3).map((d, index) => (
              <article key={index} className="ref-destination-card">
                <div className="ref-dest-img-wrap">
                  {d.image && (
                    <img
                      src={d.image}
                      alt={d.name}
                      className="ref-dest-img"
                      loading="lazy"
                    />
                  )}
                  <div className="ref-dest-img-overlay" />
                  <span className="ref-dest-badge-category">{d.kind}</span>
                  <span className="ref-dest-badge-dist">
                    <Navigation size={12} color="var(--ref-royal-gold)" />
                    {d.driveTime}
                  </span>
                </div>

                <div className="ref-dest-body">
                  <h3 className="ref-dest-title">{d.name}</h3>
                  <p className="ref-dest-desc">{d.copy}</p>

                  <div className="ref-dest-highlight">
                    <Sparkles size={13} color="var(--ref-dark-gold)" />
                    <span>{d.highlight}</span>
                  </div>

                  <div className="ref-dest-footer">
                    <div className="ref-dest-time">
                      <strong>Best Visiting Hours</strong>
                      <span>{d.bestTime}</span>
                    </div>

                    <a
                      className="ref-dest-btn"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        d.query
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${d.name} location on Google Maps`}
                    >
                      <span>Map Route</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Travel Assistance Banner */}
          <div className="ref-travel-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'var(--ref-deep-navy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 6px 16px rgba(7, 19, 31, 0.15)',
                }}
              >
                <Compass size={26} color="var(--ref-royal-gold)" />
              </div>
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--ref-deep-navy)',
                    fontSize: '20px',
                    margin: '0 0 4px',
                  }}
                >
                  Planning a Day Tour of Lucknow?
                </h4>
                <p
                  style={{
                    color: 'var(--ref-muted-text)',
                    fontSize: '13.5px',
                    margin: 0,
                    lineHeight: '1.5',
                  }}
                >
                  Our 24/7 reception desk assists with trusted local taxi rentals, verified city guides, and customized Awadhi heritage itineraries.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
              <Link
                href="/explore-lucknow"
                className="button secondary"
                style={{
                  borderRadius: '9999px',
                  height: '46px',
                  padding: '0 22px',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: 'var(--ref-deep-navy)',
                  color: 'var(--ref-deep-navy)',
                }}
              >
                Full City Guide
              </Link>
              <a
                href={`tel:${tel}`}
                className="button primary"
                style={{
                  borderRadius: '9999px',
                  height: '46px',
                  padding: '0 22px',
                  fontSize: '12px',
                  fontWeight: 700,
                  backgroundColor: 'var(--ref-royal-gold)',
                  color: 'var(--ref-deep-navy)',
                  boxShadow: '0 4px 14px rgba(244, 196, 94, 0.35)',
                }}
              >
                <Phone size={14} />
                <span>Call Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          11. HOTEL LOCATION & INTERACTIVE GOOGLE MAP
          ==================================================================== */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>LOCATION & GETTING HERE</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)', margin: '14px 0 24px' }}>
              Convenient Sitapur Road Address
            </h2>
            <p className="lede" style={{ color: 'var(--ref-muted-text)', marginBottom: '32px' }}>
              Hotel Riwaaz Inn is situated directly opposite BM Hospital on Sitapur Road (Kamlabad,
              Mubarakpur), providing clear navigation for local taxis, cabs, and private vehicles.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <MapPin color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Physical Address</b>
                  <p>{hotel.address}</p>
                </div>
              </div>

              <div className="contact-row">
                <Phone color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Front Desk Numbers</b>
                  <p>
                    <a href={`tel:${tel}`}>{hotel.phone}</a> &middot;{' '}
                    <a href={`tel:${hotel.secondaryPhone.replace(/\s/g, '')}`}>{hotel.secondaryPhone}</a>
                  </p>
                </div>
              </div>

              <div className="contact-row">
                <Clock color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Front Desk Hours</b>
                  <p>24 hours open for guest check-in & assistance</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '30px' }}>
              <a
                href={hotel.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ref-hero-btn-primary"
                style={{ height: '48px', padding: '0 24px', fontSize: '12px' }}
              >
                <Navigation size={16} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map iframe */}
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 16px 40px rgba(7, 19, 31, 0.1)',
              border: '1px solid var(--ref-border-gold)',
              minHeight: '380px',
              height: '100%',
              backgroundColor: '#e5e3df',
            }}
          >
            <iframe
              title="Hotel Riwaaz Inn Google Maps Location"
              src="https://www.google.com/maps?q=26.9481507,80.9284984&hl=en&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          12. FINAL BOOKING CTA SECTION
          ==================================================================== */}
      <section
        className="home-final-cta"
        style={{
          backgroundColor: 'var(--ref-deep-navy)',
          color: '#FFFFFF',
          padding: '100px 0',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(231, 214, 174, 0.2)',
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '0 24px',
            position: 'relative',
            zIndex: 5,
          }}
        >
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

          <p className="eyebrow" style={{ color: 'var(--ref-royal-gold)', marginBottom: '12px' }}>
            PLAN YOUR VISIT TO LUCKNOW
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              color: '#FFFFFF',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Your Next Stay Begins Here.
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: '#D5D0C7',
              lineHeight: 1.7,
              marginBottom: '36px',
            }}
          >
            Book directly with Hotel Riwaaz Inn for transparent tariffs, personal attention, and our
            best rates on Sitapur Road.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/booking" className="ref-hero-btn-primary">
              <CalendarDays size={18} />
              <span>Book Your Stay</span>
              <ChevronRight size={16} />
            </Link>

            <a
              href={`https://wa.me/918765000122?text=Hello%20Hotel%20Riwaaz%20Inn,%20I%20would%20like%20to%20enquire%20about%20room%20availability.`}
              target="_blank"
              rel="noopener noreferrer"
              className="ref-hero-btn-secondary"
            >
              <span>WhatsApp Inquiry</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
