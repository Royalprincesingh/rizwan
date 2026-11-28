import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import { destinations } from '@/data/destinations';
import { MapPin, Navigation, Compass, ExternalLink, Phone, Sparkles } from 'lucide-react';
import { hotel } from '@/data/hotel';

export const metadata: Metadata = {
  title: 'Explore Lucknow City Guide | Hotel Riwaaz Inn',
  description:
    'Discover Lucknow’s top historic attractions, culinary highlights, and craft markets near Hotel Riwaaz Inn, Sitapur Road.',
};

export default function ExploreLucknowPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="CITY GUIDE & ATTRACTIONS"
        title="The City of Grace, Architecture & Tehzeeb"
        copy="From 18th-century Nawabi monuments to legendary Awadhi kebabs and chikankari bazaars, discover Lucknow with Hotel Riwaaz Inn as your base."
        breadcrumbs={[{ label: 'Explore Lucknow' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>CURATED HIGHLIGHTS</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Iconic Destinations Across Lucknow
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Sitapur Road provides smooth connectivity to old Lucknow heritage monuments as well as
              modern shopping avenues.
            </p>
          </div>

          <div className="ref-destination-grid">
            {destinations.map((d, index) => (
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

          {/* Local Transit Assistance Banner */}
          <div
            style={{
              marginTop: '56px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--ref-border-gold)',
              borderRadius: '20px',
              padding: '32px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              boxShadow: '0 8px 30px rgba(7, 19, 31, 0.05)',
            }}
          >
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)', marginBottom: '6px' }}>
                CONCIERGE & LOCAL TRANSIT
              </p>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--ref-deep-navy)', margin: '0 0 8px' }}>
                Need help planning your day in Lucknow?
              </h3>
              <p style={{ color: 'var(--ref-muted-text)', fontSize: '14px', margin: 0, maxWidth: '640px' }}>
                Our reception team can guide you on the best routes, local taxi fares, autotaxi pickup
                points, and must-try Awadhi eateries.
              </p>
            </div>
            <a
              href={`tel:${tel}`}
              className="button primary"
              style={{
                flexShrink: 0,
                height: '48px',
                padding: '0 24px',
                fontSize: '12px',
                fontWeight: 700,
                backgroundColor: 'var(--ref-royal-gold)',
                color: 'var(--ref-deep-navy)',
                borderRadius: '9999px',
                boxShadow: '0 4px 14px rgba(244, 196, 94, 0.35)',
              }}
            >
              <Phone size={15} />
              <span>Ask Front Desk</span>
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
