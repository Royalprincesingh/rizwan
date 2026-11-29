'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BedDouble,
  Building2,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  ExternalLink,
  Maximize2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { HotelProperty, RoomCategoryItem } from '@/data/multiPropertyData';
import ReferenceHeroSection from '@/components/ReferenceHeroSection';
import ReferenceBookingPanel from '@/components/ReferenceBookingPanel';
import ReferenceAmenitiesStrip from '@/components/ReferenceAmenitiesStrip';
import { destinations } from '@/data/destinations';

function SectionLotus({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? '#ECC060' : '#B7862E';
  return (
    <div className={`lh-lotus-ornament ${dark ? 'is-dark' : ''}`} aria-hidden="true">
      <span className="lh-lotus-line" />
      <svg width="30" height="22" viewBox="0 0 44 32" fill="none">
        <path
          d="M22 2.5C22 2.5 15.8 9.8 15.8 18.2C15.8 23.2 18.8 26.8 22 26.8C25.2 26.8 28.2 23.2 28.2 18.2C28.2 9.8 22 2.5 22 2.5Z"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 26.8C16.4 26.8 9.2 22.8 6.4 15.2C4.5 9.8 9.2 5.8 9.2 5.8C9.2 5.8 11.2 13.2 15.8 18.2"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 26.8C27.6 26.8 34.8 22.8 37.6 15.2C39.5 9.8 34.8 5.8 34.8 5.8C34.8 5.8 32.8 13.2 28.2 18.2"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 29.2C16.2 30.8 27.8 30.8 32.5 29.2"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      <span className="lh-lotus-line" />
    </div>
  );
}

export default function MultiPropertyHomeClient() {
  const { db, activeProperties } = useCms();

  const [roomFilterProp, setRoomFilterProp] = useState<'all' | string>('all');
  const [galleryFilterProp, setGalleryFilterProp] = useState<'all' | string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeMapPropId, setActiveMapPropId] = useState<string>(
    activeProperties[0]?.id || 'prop-01'
  );
  const [selectedCardImg, setSelectedCardImg] = useState<Record<string, string>>({});
  const [copiedCode, setCopiedCode] = useState<string>('');
  const [quickViewRoom, setQuickViewRoom] = useState<
    (RoomCategoryItem & { property: HotelProperty }) | null
  >(null);

  useEffect(() => {
    if (activeProperties.length > 0 && !activeProperties.some((p) => p.id === activeMapPropId)) {
      setActiveMapPropId(activeProperties[0].id);
    }
  }, [activeProperties, activeMapPropId]);

  const filteredRooms = activeProperties.flatMap((prop) =>
    roomFilterProp === 'all' || roomFilterProp === prop.id
      ? prop.rooms.map((room) => ({ ...room, property: prop }))
      : []
  );

  // Curated Bento Gallery Photos across active properties
  const galleryPool = activeProperties.flatMap((prop) =>
    galleryFilterProp === 'all' || galleryFilterProp === prop.id
      ? [
          {
            id: `${prop.id}-hero`,
            src: prop.heroImage,
            caption: `${prop.shortName} — Signature View`,
            category: 'Featured',
            branch: prop.locationLabel,
          },
          ...prop.photos.map((ph) => ({
            id: ph.id,
            src: ph.src,
            caption: ph.caption,
            category: ph.category,
            branch: prop.locationLabel,
          })),
        ]
      : []
  );

  // Deduplicate by src while preserving variety across properties
  const bentoPhotos = galleryPool
    .filter((item, idx, arr) => arr.findIndex((x) => x.src === item.src) === idx)
    .slice(0, 5);

  useEffect(() => {
    if (lightboxIdx === null || bentoPhotos.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev !== null ? (prev + 1) % bentoPhotos.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev !== null ? (prev - 1 + bentoPhotos.length) % bentoPhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, bentoPhotos.length]);

  const selectedMapProperty =
    activeProperties.find((p) => p.id === activeMapPropId) || activeProperties[0];

  const activeOffers = db.offers.filter((o) => o.active);

  const handleCopyCode = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2200);
  };

  // Dynamic transit pills for selected map property
  const getTransitPills = (prop: HotelProperty) => {
    if (prop.id === 'prop-01' || prop.branchArea.toLowerCase().includes('sitapur')) {
      return [
        { label: 'BM Hospital', dist: '1 Min Walk' },
        { label: 'Bara Imambara', dist: '18 Mins Drive' },
        { label: 'Charbagh Station', dist: '28 Mins Drive' },
      ];
    }
    if (prop.id === 'prop-02' || prop.branchArea.toLowerCase().includes('gomti')) {
      return [
        { label: 'Vibhuti Khand Hub', dist: '4 Mins Drive' },
        { label: 'Hazratganj Center', dist: '14 Mins Drive' },
        { label: 'Lucknow Airport', dist: '28 Mins Drive' },
      ];
    }
    return [
      { label: 'City Center', dist: '15 Mins Drive' },
      { label: 'Railway Station', dist: '25 Mins Drive' },
      { label: 'Airport (LKO)', dist: '35 Mins Drive' },
    ];
  };

  return (
    <>
      {/* ====================================================================
          1. ABOVE-THE-FOLD HERO SECTION (Exact Reference Design — Untouched)
          ==================================================================== */}
      <ReferenceHeroSection />

      <div className="home-after-hero">
        {/* ====================================================================
            2. FLOATING BOOKING PANEL + METALLIC CHAMPAGNE-GOLD PEDESTAL
            ==================================================================== */}
        <ReferenceBookingPanel />

        {/* ====================================================================
            3. WARM-CREAM 5-ITEM KEY HIGHLIGHTS STRIP
            ==================================================================== */}
        <ReferenceAmenitiesStrip />

        {/* ====================================================================
            4. OUR TWO LUCKNOW HOTELS — CARDS + AT-A-GLANCE COMPARISON BAR
            ==================================================================== */}
        <section className="lh-section lh-bg-white">
          <div className="lh-container">
            <div className="lh-section-header-center">
              <SectionLotus />
              <p className="lh-eyebrow">OUR LUCKNOW LOCATIONS</p>
              <h2 className="lh-title">Two Premier Hotels Under One Trusted Name</h2>
              <p className="lh-subtitle">{db.brandContent.conceptBannerNote}</p>
            </div>

            <div
              className={`lh-properties-grid ${
                activeProperties.length >= 3 ? 'three-cols' : 'two-cols'
              }`}
            >
              {activeProperties.map((prop) => {
                const thumbList = [
                  prop.heroImage,
                  ...prop.photos.map((p) => p.src).filter((src) => src !== prop.heroImage),
                ].slice(0, 4);
                const displayImg = selectedCardImg[prop.id] || prop.heroImage;
                const openRoomsCount = prop.rooms.reduce((sum, r) => sum + r.availableCount, 0);
                const cleanPhone = prop.phone.replace(/\s/g, '');
                const waLink = `https://wa.me/${prop.whatsapp}?text=${encodeURIComponent(
                  `Hello ${prop.shortName}, I would like to check room availability.`
                )}`;

                return (
                  <article key={prop.id} className="lh-prop-card">
                    <div className="lh-prop-media">
                      <img src={displayImg} alt={prop.shortName} className="lh-prop-img" />
                      <div className="lh-prop-media-scrim" />

                      <div className="lh-prop-badges-top">
                        <span className="lh-badge-code">{prop.code}</span>
                        <span className="lh-badge-live">
                          <span className="lh-live-dot" />
                          {openRoomsCount} Rooms Open
                        </span>
                      </div>

                      <div className="lh-prop-badges-bottom">
                        <span className="lh-badge-rating">{prop.ratingSummary}</span>
                        <span className="lh-badge-price">
                          From ₹{prop.startingPrice.toLocaleString('en-IN')}/night
                        </span>
                      </div>
                    </div>

                    {thumbList.length > 1 && (
                      <div className="lh-thumb-strip" aria-label={`${prop.shortName} photos`}>
                        {thumbList.map((src, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`lh-thumb-btn ${displayImg === src ? 'active' : ''}`}
                            onClick={() =>
                              setSelectedCardImg((prev) => ({ ...prev, [prop.id]: src }))
                            }
                            aria-label={`Preview photo ${idx + 1}`}
                          >
                            <img src={src} alt="" loading="lazy" />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="lh-prop-body">
                      <span className="lh-prop-area">{prop.branchArea}</span>
                      <h3 className="lh-prop-name">{prop.shortName}</h3>
                      <p className="lh-prop-summary">{prop.summary}</p>

                      <div className="lh-prop-facts">
                        <div className="lh-prop-fact-row">
                          <MapPin size={15} className="lh-fact-icon" />
                          <span>{prop.address}</span>
                        </div>
                        <div className="lh-prop-fact-row">
                          <Phone size={15} className="lh-fact-icon" />
                          <span>
                            Reception:{' '}
                            <a href={`tel:${cleanPhone}`}>
                              <strong>{prop.phone}</strong>
                            </a>{' '}
                            &middot; {prop.email}
                          </span>
                        </div>
                        <div className="lh-prop-fact-row">
                          <CheckCircle2 size={15} className="lh-fact-icon" />
                          <span>
                            {prop.rooms.length} Room Categories &middot;{' '}
                            {prop.amenities.filter((a) => a.enabled).length} Verified Amenities
                          </span>
                        </div>
                      </div>

                      <div className="lh-prop-actions">
                        <Link href={`/properties/${prop.slug}`} className="lh-btn-navy">
                          <span>Explore Hotel</span>
                          <ArrowRight size={14} />
                        </Link>
                        <Link href={`/booking?property=${prop.id}`} className="lh-btn-gold">
                          <span>Book Stay</span>
                        </Link>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lh-btn-wa"
                          title={`WhatsApp ${prop.shortName}`}
                        >
                          <MessageCircle size={15} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Side-by-Side Quick Comparison Strip */}
            {activeProperties.length >= 2 && (
              <div className="lh-quick-compare-card">
                <div className="lh-quick-compare-head">
                  <div>
                    <span className="lh-quick-compare-eyebrow">WHICH LOCATION SUITS YOUR TRIP?</span>
                    <h4>Side-by-Side Lucknow Branch Comparison</h4>
                  </div>
                  <Link href="/booking?mode=compare" className="lh-btn-gold">
                    <span>Compare Live Room Rates</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="lh-quick-compare-table-wrap">
                  <table className="lh-quick-compare-table">
                    <thead>
                      <tr>
                        <th>Key Stay Criteria</th>
                        {activeProperties.map((p) => (
                          <th key={p.id}>
                            <span className="lh-th-code">{p.code}</span>
                            <strong>{p.shortName}</strong>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Neighbourhood &amp; Access</td>
                        {activeProperties.map((p) => (
                          <td key={p.id}>{p.branchArea}</td>
                        ))}
                      </tr>
                      <tr>
                        <td>Ideal For</td>
                        {activeProperties.map((p) => (
                          <td key={p.id}>{p.accentTag}</td>
                        ))}
                      </tr>
                      <tr>
                        <td>Starting Direct Tariff</td>
                        {activeProperties.map((p) => (
                          <td key={p.id}>
                            <strong className="lh-td-price">
                              ₹{p.startingPrice.toLocaleString('en-IN')} / night
                            </strong>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td>24×7 Reception Desk</td>
                        {activeProperties.map((p) => (
                          <td key={p.id}>
                            <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="lh-td-tel">
                              {p.phone}
                            </a>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            5. CURATED ROOMS & SUITES ACROSS LOCATIONS
            ==================================================================== */}
        <section className="lh-section lh-bg-cream">
          <div className="lh-container">
            <div className="lh-section-header-split">
              <div>
                <p className="lh-eyebrow">CURATED ACCOMMODATION</p>
                <h2 className="lh-title">Signature Rooms &amp; Suites</h2>
                <p className="lh-subtitle-inline">
                  Thoughtfully appointed rooms across both Lucknow addresses with complimentary
                  high-speed Wi-Fi and 24×7 room service.
                </p>
              </div>

              <div className="lh-filter-pills" role="tablist" aria-label="Filter rooms by hotel">
                <button
                  type="button"
                  role="tab"
                  aria-selected={roomFilterProp === 'all'}
                  className={`lh-pill-tab ${roomFilterProp === 'all' ? 'active' : ''}`}
                  onClick={() => setRoomFilterProp('all')}
                >
                  All Hotels ({activeProperties.reduce((n, p) => n + p.rooms.length, 0)})
                </button>
                {activeProperties.map((prop) => (
                  <button
                    key={prop.id}
                    type="button"
                    role="tab"
                    aria-selected={roomFilterProp === prop.id}
                    className={`lh-pill-tab ${roomFilterProp === prop.id ? 'active' : ''}`}
                    onClick={() => setRoomFilterProp(prop.id)}
                  >
                    {prop.locationLabel} ({prop.rooms.length})
                  </button>
                ))}
              </div>
            </div>

            <div className="lh-rooms-grid">
              {filteredRooms.slice(0, 6).map((room) => (
                <article key={room.id} className="lh-room-card">
                  <div className="lh-room-media">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="lh-room-img"
                      loading="lazy"
                    />
                    <span className="lh-room-code-tag">{room.property.code}</span>
                    <span className="lh-room-avail-tag">
                      <ShieldCheck size={12} />
                      {room.availableCount} Left
                    </span>
                    <button
                      type="button"
                      className="lh-room-quickview-btn"
                      onClick={() => setQuickViewRoom(room)}
                    >
                      <Eye size={13} />
                      <span>Quick View</span>
                    </button>
                  </div>

                  <div className="lh-room-body">
                    <div className="lh-room-meta-row">
                      <span className="lh-room-branch">{room.property.shortName}</span>
                      <span className="lh-room-spec">
                        <BedDouble size={13} />
                        {room.areaSqFt} sq.ft
                      </span>
                    </div>

                    <h3 className="lh-room-title">{room.name}</h3>
                    <p className="lh-room-desc">{room.tagline}</p>

                    <div className="lh-room-pills">
                      {room.features.slice(0, 3).map((f, idx) => (
                        <span key={idx} className="lh-feature-pill">
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="lh-room-footer">
                      <div className="lh-room-price">
                        <del>₹{room.basePrice.toLocaleString('en-IN')}</del>
                        <strong>₹{room.offerPrice.toLocaleString('en-IN')}</strong>
                        <small>/night</small>
                      </div>

                      <Link
                        href={`/booking?property=${room.propertyId}&room=${room.id}`}
                        className="lh-btn-gold lh-room-book-btn"
                      >
                        <span>Select Room</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. EDITORIAL BENTO PHOTO TOUR + FULLSCREEN LIGHTBOX
            ==================================================================== */}
        {bentoPhotos.length > 0 && (
          <section className="lh-section lh-bg-white">
            <div className="lh-container">
              <div className="lh-section-header-split">
                <div>
                  <p className="lh-eyebrow">VISUAL AMBIENCE TOUR</p>
                  <h2 className="lh-title">Inside Hotel Riwaaz Inn</h2>
                  <p className="lh-subtitle-inline">
                    Authentic photography across our Lucknow reception lounges, plush bedrooms, and
                    private en-suite interiors. Click any frame to enlarge.
                  </p>
                </div>

                <div className="lh-filter-pills">
                  <button
                    type="button"
                    className={`lh-pill-tab ${galleryFilterProp === 'all' ? 'active' : ''}`}
                    onClick={() => {
                      setGalleryFilterProp('all');
                      setLightboxIdx(null);
                    }}
                  >
                    All Photos
                  </button>
                  {activeProperties.map((prop) => (
                    <button
                      key={prop.id}
                      type="button"
                      className={`lh-pill-tab ${galleryFilterProp === prop.id ? 'active' : ''}`}
                      onClick={() => {
                        setGalleryFilterProp(prop.id);
                        setLightboxIdx(null);
                      }}
                    >
                      {prop.locationLabel}
                    </button>
                  ))}
                  <Link href="/gallery" className="lh-btn-outline-navy">
                    <Camera size={14} />
                    <span>Full Gallery</span>
                  </Link>
                </div>
              </div>

              <div className="lh-bento-gallery">
                {bentoPhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    className={`lh-bento-item ${index === 0 ? 'is-featured' : ''}`}
                    onClick={() => setLightboxIdx(index)}
                  >
                    <img src={photo.src} alt={photo.caption} loading="lazy" />
                    <div className="lh-bento-scrim" />
                    <span className="lh-bento-branch">{photo.branch}</span>
                    <span className="lh-bento-zoom" aria-hidden="true">
                      <Maximize2 size={15} />
                    </span>
                    <div className="lh-bento-caption">
                      <small>{photo.category}</small>
                      <strong>{photo.caption}</strong>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ====================================================================
            7. ROYAL DEEP NAVY HERITAGE BAND: TRUST STATS + REVIEWS + OFFERS
            ==================================================================== */}
        <section className="lh-section lh-bg-navy">
          <div className="lh-container">
            {/* 4 Gold-Framed Hospitality Counters */}
            <div className="lh-navy-stats-strip">
              <div className="lh-navy-stat-item">
                <Building2 size={20} className="lh-stat-icon" />
                <div>
                  <strong>0{activeProperties.length} Prime Hotels</strong>
                  <span>Sitapur Road &amp; Gomti Nagar</span>
                </div>
              </div>
              <div className="lh-navy-stat-item">
                <Award size={20} className="lh-stat-icon" />
                <div>
                  <strong>4.7 ★ Guest Rating</strong>
                  <span>Verified Family &amp; Corporate Stays</span>
                </div>
              </div>
              <div className="lh-navy-stat-item">
                <Zap size={20} className="lh-stat-icon" />
                <div>
                  <strong>100% Power &amp; Wi-Fi</strong>
                  <span>24×7 Backup &amp; Split AC Comfort</span>
                </div>
              </div>
              <div className="lh-navy-stat-item">
                <Clock size={20} className="lh-stat-icon" />
                <div>
                  <strong>24×7 Front Desks</strong>
                  <span>Direct Booking Best-Rate Guarantee</span>
                </div>
              </div>
            </div>

            <div className="lh-section-header-center">
              <SectionLotus dark />
              <p className="lh-eyebrow is-gold">VERIFIED GUEST EXPERIENCES</p>
              <h2 className="lh-title is-light">Loved Across Both Lucknow Hotels</h2>
              <p className="lh-subtitle is-light">
                Independent guest ratings for each branch, united by our signature Awadhi warmth,
                spotless rooms, and attentive 24×7 service.
              </p>
            </div>

            <div className="lh-reviews-grid">
              {activeProperties.flatMap((prop) =>
                prop.reviews.map((rev) => (
                  <article key={rev.id} className="lh-review-card">
                    <span className="lh-review-quote-mark" aria-hidden="true">
                      &ldquo;
                    </span>
                    <div className="lh-review-head">
                      <span className="lh-review-branch">{prop.shortName}</span>
                      <div className="lh-review-stars">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} size={13} fill="#eec05e" color="#eec05e" />
                        ))}
                      </div>
                    </div>
                    <p className="lh-review-quote">&ldquo;{rev.comment}&rdquo;</p>
                    <div className="lh-review-author">
                      <div>
                        <strong>{rev.guestName}</strong>
                        <span>
                          {rev.tripType} &middot; {rev.date}
                        </span>
                      </div>
                      <span className="lh-verified-stay-pill">
                        <CheckCircle2 size={11} /> Verified
                      </span>
                    </div>
                  </article>
                ))
              )}
            </div>

            {activeOffers.length > 0 && (
              <div className="lh-offers-box">
                <div className="lh-offers-box-head">
                  <div>
                    <span className="lh-offers-tag">
                      <Sparkles size={13} /> DIRECT WEBSITE PRIVILEGES
                    </span>
                    <h3>Unlock Extra Savings When You Book Direct</h3>
                  </div>
                  <Link href="/booking?mode=compare" className="lh-offers-compare-link">
                    Compare Both Hotels &rarr;
                  </Link>
                </div>

                <div className="lh-offers-grid">
                  {activeOffers.map((offer) => {
                    const targetProp =
                      offer.applicablePropertyId === 'all'
                        ? 'Valid at Both Lucknow Locations'
                        : activeProperties.find((p) => p.id === offer.applicablePropertyId)
                            ?.shortName || 'Selected Location';

                    const bookingHref =
                      offer.applicablePropertyId === 'all'
                        ? `/booking?mode=compare&promo=${offer.code}`
                        : `/booking?property=${offer.applicablePropertyId}&promo=${offer.code}`;

                    return (
                      <div key={offer.id} className="lh-offer-item">
                        <div className="lh-offer-badge">
                          <strong>{offer.discountPercent}%</strong>
                          <span>OFF</span>
                        </div>

                        <div className="lh-offer-content">
                          <span className="lh-offer-scope">{targetProp}</span>
                          <h4>{offer.title}</h4>
                          <div className="lh-offer-btns">
                            <button
                              type="button"
                              className="lh-copy-code-btn"
                              onClick={() => handleCopyCode(offer.code)}
                            >
                              <Tag size={12} />
                              <span>{offer.code}</span>
                              {copiedCode === offer.code ? (
                                <Check size={13} className="copied-check" />
                              ) : (
                                <Copy size={12} />
                              )}
                            </button>

                            <Link href={bookingHref} className="lh-apply-offer-link">
                              <span>Apply &amp; Book</span>
                              <ArrowRight size={13} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            8. EXPLORE LUCKNOW HERITAGE LANDMARKS
            ==================================================================== */}
        <section className="lh-section lh-bg-white">
          <div className="lh-container">
            <div className="lh-section-header-split">
              <div>
                <p className="lh-eyebrow">THE CITY OF NAWABS</p>
                <h2 className="lh-title">Explore Lucknow From Either Hotel</h2>
                <p className="lh-subtitle-inline">
                  Iconic Awadhi monuments, culinary trails, and business hubs within easy reach of
                  Sitapur Road &amp; Gomti Nagar.
                </p>
              </div>
              <Link href="/explore-lucknow" className="lh-btn-outline-navy">
                <span>Full City Guide</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="lh-destinations-grid">
              {destinations.slice(0, 3).map((d, index) => (
                <article key={index} className="lh-dest-card">
                  <div className="lh-dest-media">
                    {d.image && (
                      <img src={d.image} alt={d.name} className="lh-dest-img" loading="lazy" />
                    )}
                    <div className="lh-dest-scrim" />
                    <span className="lh-dest-kind">{d.kind}</span>
                    <span className="lh-dest-dist">
                      <Navigation size={11} color="#eec05e" />
                      {d.driveTime}
                    </span>
                  </div>

                  <div className="lh-dest-body">
                    <h3 className="lh-dest-title">{d.name}</h3>
                    <p className="lh-dest-copy">{d.copy}</p>

                    <div className="lh-dest-highlight">
                      <Sparkles size={13} />
                      <span>{d.highlight}</span>
                    </div>

                    <div className="lh-dest-footer">
                      <div className="lh-dest-hours">
                        <strong>Best Visiting Hours</strong>
                        <span>{d.bestTime}</span>
                      </div>

                      <a
                        className="lh-dest-map-btn"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          d.query
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Map Route</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            9. DUAL-PROPERTY GOOGLE MAPS + FLOATING ROYAL RESERVATION PEDESTAL
            ==================================================================== */}
        {selectedMapProperty && (
          <section className="lh-section lh-bg-cream lh-bottom-section">
            <div className="lh-container">
              <div className="lh-section-header-split">
                <div>
                  <p className="lh-eyebrow">DIRECTIONS &amp; 24×7 RECEPTION</p>
                  <h2 className="lh-title">Locate Our Hotels in Lucknow</h2>
                </div>

                <div className="lh-filter-pills">
                  {activeProperties.map((prop) => (
                    <button
                      key={prop.id}
                      type="button"
                      className={`lh-pill-tab ${activeMapPropId === prop.id ? 'active' : ''}`}
                      onClick={() => setActiveMapPropId(prop.id)}
                    >
                      {prop.shortName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lh-map-card">
                <div className="lh-map-info">
                  <span className="lh-map-code">{selectedMapProperty.code}</span>
                  <h3 className="lh-map-title">{selectedMapProperty.shortName}</h3>
                  <p className="lh-map-area">{selectedMapProperty.branchArea}</p>

                  {/* Dynamic Transit Distance Chips */}
                  <div className="lh-transit-chips">
                    {getTransitPills(selectedMapProperty).map((item, i) => (
                      <div key={i} className="lh-transit-chip">
                        <strong>{item.label}</strong>
                        <span>{item.dist}</span>
                      </div>
                    ))}
                  </div>

                  <div className="lh-map-details">
                    <div className="lh-map-detail-item">
                      <MapPin size={18} className="lh-map-icon" />
                      <div>
                        <strong>Hotel Address</strong>
                        <p>{selectedMapProperty.address}</p>
                      </div>
                    </div>

                    <div className="lh-map-detail-item">
                      <Phone size={18} className="lh-map-icon" />
                      <div>
                        <strong>24×7 Front Desk &amp; Email</strong>
                        <p>
                          <a href={`tel:${selectedMapProperty.phone.replace(/\s/g, '')}`}>
                            {selectedMapProperty.phone}
                          </a>{' '}
                          &middot; {selectedMapProperty.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lh-map-actions">
                    <a
                      href={selectedMapProperty.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lh-btn-gold"
                    >
                      <Navigation size={14} />
                      <span>Open Google Maps</span>
                    </a>
                    <Link
                      href={`/properties/${selectedMapProperty.slug}`}
                      className="lh-btn-navy"
                    >
                      <span>Explore {selectedMapProperty.locationLabel}</span>
                      <ArrowRight size={14} />
                    </Link>
                    <a
                      href={`https://wa.me/${selectedMapProperty.whatsapp}?text=${encodeURIComponent(
                        `Hello ${selectedMapProperty.shortName}, please share location pin & room availability.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lh-btn-wa"
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>

                <div className="lh-map-embed">
                  <iframe
                    key={selectedMapProperty.id}
                    title={`${selectedMapProperty.shortName} Google Map`}
                    src={selectedMapProperty.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Floating Royal Navy + Champagne-Gold Pedestal CTA (Echoes Top Booking Bar) */}
              <div className="lh-closing-pedestal-wrap">
                <div className="lh-closing-card">
                  <div className="lh-closing-text">
                    <span className="lh-eyebrow is-gold">PLAN YOUR STAY IN LUCKNOW</span>
                    <h3>Two Premier Addresses. One Timeless Riwaaz.</h3>
                    <p>
                      Compare live room availability across Sitapur Road &amp; Gomti Nagar and get
                      instant booking confirmation at official direct tariffs.
                    </p>
                  </div>

                  <div className="lh-closing-btns">
                    <Link href="/booking?mode=compare" className="lh-btn-gold lh-btn-lg">
                      <CalendarDays size={16} />
                      <span>Compare &amp; Book Now</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link href="/properties" className="lh-btn-outline-gold lh-btn-lg">
                      <span>View Both Hotels</span>
                    </Link>
                  </div>
                </div>
                <div className="lh-closing-gold-base" aria-hidden="true" />
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ====================================================================
          FULLSCREEN BENTO GALLERY LIGHTBOX MODAL
          ==================================================================== */}
      {lightboxIdx !== null && bentoPhotos[lightboxIdx] && (
        <div
          className="lh-lightbox-backdrop"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
        >
          <button
            type="button"
            className="lh-lightbox-close"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close photo"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="lh-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + bentoPhotos.length) % bentoPhotos.length);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="lh-lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img
              src={bentoPhotos[lightboxIdx].src}
              alt={bentoPhotos[lightboxIdx].caption}
            />
            <div className="lh-lightbox-meta">
              <div>
                <span>
                  {bentoPhotos[lightboxIdx].branch} &middot; {bentoPhotos[lightboxIdx].category}
                </span>
                <strong>{bentoPhotos[lightboxIdx].caption}</strong>
              </div>
              <small>
                {lightboxIdx + 1} / {bentoPhotos.length}
              </small>
            </div>
          </div>

          <button
            type="button"
            className="lh-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % bentoPhotos.length);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* ====================================================================
          INTERACTIVE ROOM QUICK-VIEW MODAL
          ==================================================================== */}
      {quickViewRoom && (
        <div
          className="mp-modal-backdrop"
          onClick={() => setQuickViewRoom(null)}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewRoom.name}
        >
          <div className="mp-room-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mp-modal-close"
              onClick={() => setQuickViewRoom(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="mp-room-modal-media">
              <img src={quickViewRoom.image} alt={quickViewRoom.name} />
              <span
                className="mp-prop-code-badge"
                style={{ position: 'absolute', top: 14, left: 14 }}
              >
                {quickViewRoom.property.code}
              </span>
            </div>

            <div className="mp-room-modal-body">
              <span className="mp-room-branch-chip">
                {quickViewRoom.property.shortName} &middot; {quickViewRoom.property.branchArea}
              </span>
              <h3>{quickViewRoom.name}</h3>
              <p className="mp-modal-tagline">{quickViewRoom.tagline}</p>

              <div className="mp-modal-specs">
                <div>
                  <span>Bed Type</span>
                  <strong>{quickViewRoom.bedType}</strong>
                </div>
                <div>
                  <span>Room Area</span>
                  <strong>{quickViewRoom.areaSqFt} sq.ft</strong>
                </div>
                <div>
                  <span>Occupancy</span>
                  <strong>{quickViewRoom.capacity}</strong>
                </div>
                <div>
                  <span>Availability</span>
                  <strong style={{ color: '#15803d' }}>
                    {quickViewRoom.availableCount} Rooms Open
                  </strong>
                </div>
              </div>

              <div className="mp-modal-features">
                {quickViewRoom.features.map((feat, idx) => (
                  <span key={idx} className="lh-feature-pill">
                    <CheckCircle2 size={12} color="#b7862e" />
                    {feat}
                  </span>
                ))}
              </div>

              <div className="mp-modal-footer">
                <div className="mp-modal-price">
                  <del>₹{quickViewRoom.basePrice.toLocaleString('en-IN')}</del>
                  <strong>₹{quickViewRoom.offerPrice.toLocaleString('en-IN')}</strong>
                  <span>/ night + taxes</span>
                </div>

                <div className="mp-modal-ctas">
                  <Link
                    href={`/booking?property=${quickViewRoom.propertyId}&room=${quickViewRoom.id}`}
                    className="lh-btn-gold"
                    onClick={() => setQuickViewRoom(null)}
                  >
                    <span>Book This Room</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={`/properties/${quickViewRoom.property.slug}`}
                    className="lh-btn-navy"
                    onClick={() => setQuickViewRoom(null)}
                  >
                    <span>Hotel Page</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
