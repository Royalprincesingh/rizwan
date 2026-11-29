'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useCms } from '@/context/CmsContext';

const matrixRows = [
  { feature: 'Hotel Photos & Gallery', status: 'Separate per Property' },
  { feature: 'Room Categories & Layouts', status: 'Separate per Property' },
  { feature: 'Room Prices & Seasonal Offers', status: 'Separate per Property' },
  { feature: 'Live Room Availability', status: 'Separate per Property' },
  { feature: 'On-Site Amenities', status: 'Separate per Property' },
  { feature: 'Direct Reception Contact Number', status: 'Separate per Property' },
  { feature: 'Google Maps & Coordinates', status: 'Separate per Property' },
  { feature: 'Verified Guest Reviews', status: 'Separate per Property' },
  { feature: 'Hotel Riwaaz Inn Luxury Branding', status: 'Common Across Brand', isCommon: true },
];

export default function PropertiesOverviewClient() {
  const { activeProperties } = useCms();

  return (
    <>
      <PageHero
        eyebrow="OUR PROPERTIES IN LUCKNOW"
        title="One Brand. Distinct Lucknow Locations."
        copy="Each Hotel Riwaaz Inn property operates with its own dedicated room categories, live tariffs, gallery, front desk phone number, and Google Map — connected by one seamless reservation system."
        breadcrumbs={[{ label: 'Our Properties' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="mp-comparison-cards-grid">
            {activeProperties.map((prop) => {
              const availRooms = prop.rooms.reduce((sum, r) => sum + r.availableCount, 0);
              return (
                <article key={prop.id} className="mp-property-detail-card">
                  <div className="mp-detail-card-head">
                    <img src={prop.heroImage} alt={prop.shortName} className="mp-detail-card-img" />
                    <span className="mp-detail-code">{prop.code}</span>
                    <span className="mp-detail-price-tag">
                      From ₹{prop.startingPrice.toLocaleString('en-IN')}/night
                    </span>
                  </div>

                  <div className="mp-detail-card-body">
                    <div className="mp-detail-title-row">
                      <div>
                        <h3>{prop.shortName}</h3>
                        <p className="mp-detail-area">
                          {prop.locationLabel} &middot; {prop.branchArea}
                        </p>
                      </div>
                      <span className="mp-detail-rating">{prop.ratingSummary}</span>
                    </div>

                    <p className="mp-detail-summary">{prop.summary}</p>

                    <div className="mp-detail-facts">
                      <div>
                        <MapPin size={15} className="mp-fact-icon" />
                        <span>{prop.address}</span>
                      </div>
                      <div>
                        <Phone size={15} className="mp-fact-icon" />
                        <span>
                          Reception: <strong>{prop.phone}</strong> &middot; {prop.email}
                        </span>
                      </div>
                      <div>
                        <ShieldCheck size={15} className="mp-fact-icon" />
                        <span>
                          {prop.rooms.length} Room Types &middot; {availRooms} Rooms Currently Open
                        </span>
                      </div>
                    </div>

                    <div className="mp-detail-actions">
                      <Link href={`/properties/${prop.slug}`} className="mp-btn-navy">
                        <span>Explore {prop.locationLabel}</span>
                        <ArrowRight size={15} />
                      </Link>
                      <Link href={`/booking?property=${prop.id}`} className="mp-btn-gold">
                        <span>Book This Property</span>
                      </Link>
                      <a
                        href={prop.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-btn-outline"
                      >
                        <Navigation size={14} />
                        <span>Map</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side-by-Side Property Feature Matrix */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
                TRANSPARENT PROPERTY STRUCTURE
              </p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Independent Property Management Matrix
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Every hotel branch maintains separate rooms, pricing, availability, photos, and maps
              under common Hotel Riwaaz Inn standards.
            </p>
          </div>

          <div className="mp-matrix-table-wrap">
            <table className="mp-matrix-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  {activeProperties.map((p) => (
                    <th key={p.id}>{p.shortName}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrixRows.map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    {activeProperties.map((p) => (
                      <td key={p.id}>
                        <span className={`mp-matrix-badge ${row.isCommon ? 'common' : 'separate'}`}>
                          {row.isCommon ? (
                            <>
                              <Sparkles size={13} /> Common ({p.brandName})
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={13} /> Separate ({p.locationLabel})
                            </>
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '36px', textAlign: 'center' }}>
            <Link href="/booking?mode=compare" className="mp-btn-gold">
              <Building2 size={16} />
              <span>Compare Live Rooms &amp; Book Now</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
