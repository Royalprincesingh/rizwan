'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useCms } from '@/context/CmsContext';

export default function SinglePropertyPageClient({ slug }: { slug: string }) {
  const { activeProperties } = useCms();
  const [photoCat, setPhotoCat] = useState<string>('All');

  const property =
    activeProperties.find((p) => p.slug === slug);

  if (!property) {
    return (
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell" style={{ textAlign: 'center', padding: '60px 0' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
            Property Not Found
          </h1>
          <p style={{ color: 'var(--ref-muted-text)', margin: '16px 0 28px' }}>
            Please select one of our active Hotel Riwaaz Inn locations below.
          </p>
          <Link href="/properties" className="mp-btn-gold">
            View All Properties
          </Link>
        </div>
      </section>
    );
  }

  const tel = property.phone.replace(/\s/g, '');
  const categories = ['All', ...Array.from(new Set(property.photos.map((p) => p.category)))];
  const visiblePhotos =
    photoCat === 'All'
      ? property.photos
      : property.photos.filter((p) => p.category === photoCat);

  const otherProperties = activeProperties.filter((p) => p.id !== property.id);

  return (
    <>
      {/* Dedicated Property Hero */}
      <section className="mp-single-prop-hero">
        <img
          src={property.heroImage}
          alt={property.shortName}
          className="mp-single-prop-hero-bg"
        />
        <div className="mp-single-prop-hero-overlay" />

        <div className="shell mp-single-prop-hero-content">
          <div className="ref-breadcrumbs">
            <Link href="/" className="ref-breadcrumb-link">
              Home
            </Link>
            <span className="ref-breadcrumb-sep">/</span>
            <Link href="/properties" className="ref-breadcrumb-link">
              Our Properties
            </Link>
            <span className="ref-breadcrumb-sep">/</span>
            <span className="ref-breadcrumb-current">{property.shortName}</span>
          </div>

          <div className="mp-single-prop-badges">
            <span className="mp-prop-code-badge">{property.code}</span>
            <span className="mp-prop-rating-pill">{property.ratingSummary}</span>
          </div>

          <h1>{property.brandName}</h1>
          <p className="mp-single-prop-loc">
            {property.locationLabel} &bull; {property.branchArea}
          </p>
          <p className="mp-single-prop-desc">{property.summary}</p>

          <div className="mp-single-prop-cta-row">
            <Link href={`/booking?property=${property.id}`} className="mp-explore-hotel-btn">
              <CalendarDays size={17} />
              <span>Book at {property.locationLabel}</span>
              <ArrowRight size={16} />
            </Link>
            <a href={`tel:${tel}`} className="mp-direct-book-btn">
              <Phone size={16} />
              <span>Call Desk: {property.phone}</span>
            </a>
            <a
              href={property.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-direct-book-btn"
            >
              <Navigation size={16} />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quick Property Info Bar */}
      <div className="mp-prop-facts-strip">
        <div className="shell mp-prop-facts-inner">
          <div>
            <strong>Address</strong>
            <span>{property.address}</span>
          </div>
          <div>
            <strong>Check-In / Check-Out</strong>
            <span>
              {property.checkInTime} / {property.checkOutTime}
            </span>
          </div>
          <div>
            <strong>Starting Tariff</strong>
            <span>₹{property.startingPrice.toLocaleString('en-IN')} / night</span>
          </div>
          <div>
            <strong>Direct Contact</strong>
            <span>{property.phone}</span>
          </div>
        </div>
      </div>

      {/* 1. Separate Room Categories, Prices & Live Availability */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
                {property.code} &bull; DEDICATED ROOMS &amp; TARIFFS
              </p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Rooms &amp; Booking Enquiries
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Explore room categories and indicative tariffs. Contact reception to confirm availability for{' '}
              {property.shortName}.
            </p>
          </div>

          <div className="room-cards-grid">
            {property.rooms.map((room) => (
              <article key={room.id} className="room-card">
                <div className="room-card-image-wrap">
                  <img src={room.image} alt={room.name} className="room-card-img" />
                  {room.badge && <span className="room-badge">{room.badge}</span>}
                  <span className="room-verified-tag">
                    <ShieldCheck size={13} />
                    Enquire for Availability
                  </span>
                </div>

                <div className="room-card-body">
                  <div className="room-card-meta">
                    <span className="room-capacity">
                      <BedDouble size={14} />
                      {room.capacity} &middot; {room.areaSqFt} sq.ft
                    </span>
                    <span className="mp-room-price-block">
                      <del>₹{room.basePrice.toLocaleString('en-IN')}</del>
                      <strong>₹{room.offerPrice.toLocaleString('en-IN')}</strong>
                    </span>
                  </div>

                  <h3 className="room-title">{room.name}</h3>
                  <p className="room-desc">{room.tagline}</p>

                  <div className="room-amenities-pills">
                    {room.features.map((f, i) => (
                      <span key={i} className="amenity-pill">
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="room-card-footer">
                    <Link
                      href={`/booking?property=${property.id}&room=${room.id}`}
                      className="button gold room-btn"
                    >
                      <span>Book Room — ₹{room.offerPrice.toLocaleString('en-IN')}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Separate Property Amenities */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
                ON-SITE FACILITIES AT {property.code}
              </p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Property Amenities
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Verified amenities managed specifically for {property.shortName}.
            </p>
          </div>

          <div className="mp-amenities-cards-grid">
            {property.amenities
              .filter((a) => a.enabled)
              .map((am) => (
                <div key={am.id} className="mp-amenity-box">
                  <div className="mp-amenity-box-top">
                    <CheckCircle2 size={20} color="#8a5610" />
                    <span className="mp-amenity-cat-tag">{am.category}</span>
                  </div>
                  <h3>{am.name}</h3>
                  <p>{am.description}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 3. Separate Property Photo Gallery */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="mp-filter-header">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
                DEDICATED PHOTO GALLERY
              </p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Inside {property.shortName}
              </h2>
            </div>

            <div className="mp-property-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`mp-prop-tab ${photoCat === cat ? 'active' : ''}`}
                  onClick={() => setPhotoCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mp-prop-gallery-grid">
            {visiblePhotos.map((ph) => (
              <figure key={ph.id} className="mp-prop-photo-card">
                <img src={ph.src} alt={ph.caption} loading="lazy" />
                <figcaption>
                  <span>{ph.category}</span>
                  <strong>{ph.caption}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Separate Guest Reviews */}
      <section className="section testimonials-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GUEST REVIEWS &bull; {property.code}</p>
              <h2>What Guests Say About {property.locationLabel}</h2>
            </div>
          </div>

          {!property.reviews.length && <p>Guest reviews will be added soon.</p>}
          <div className="mp-reviews-grid">
            {property.reviews.map((rev) => (
              <article key={rev.id} className="mp-review-card">
                <div className="mp-review-top">
                  <span className="mp-review-prop-tag">{rev.tripType}</span>
                  <div className="mp-stars">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={14} fill="#eec05e" color="#eec05e" />
                    ))}
                  </div>
                </div>
                <p className="mp-review-quote">&ldquo;{rev.comment}&rdquo;</p>
                <div className="mp-review-author">
                  <strong>{rev.guestName}</strong>
                  <small>{rev.date}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Separate Contact Desk & Google Map */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
              LOCATION &amp; DIRECT DESK
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                color: 'var(--ref-deep-navy)',
                margin: '12px 0 20px',
              }}
            >
              Reach {property.shortName}
            </h2>

            <div className="contact-list">
              <div className="contact-row">
                <MapPin color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Address</b>
                  <p>{property.address}</p>
                </div>
              </div>
              <div className="contact-row">
                <Phone color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Front Desk Numbers</b>
                  <p>
                    <a href={`tel:${tel}`}>{property.phone}</a> &middot; {property.secondaryPhone}
                  </p>
                </div>
              </div>
              <div className="contact-row">
                <Mail color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Branch Email</b>
                  <p>{property.email}</p>
                </div>
              </div>
              <div className="contact-row">
                <Clock color="var(--ref-dark-gold)" />
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)' }}>Standard Timings</b>
                  <p>
                    Check-in: {property.checkInTime} &middot; Check-out: {property.checkOutTime}{' '}
                    (24×7 Desk)
                  </p>
                </div>
              </div>
            </div>

            {otherProperties.length > 0 && (
              <div className="mp-switch-branch-card">
                <strong>Looking for our other Lucknow location?</strong>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                  {otherProperties.map((op) => (
                    <Link key={op.id} href={`/properties/${op.slug}`} className="mp-btn-outline">
                      <span>Switch to {op.shortName} &rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid var(--ref-border-gold)',
              minHeight: '400px',
            }}
          >
            <iframe
              title={`${property.shortName} Map`}
              src={property.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
