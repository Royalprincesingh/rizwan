import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import GalleryGrid from '@/components/GalleryGrid';
import { hotel } from '@/data/hotel';
import { ShieldCheck, Camera, Sparkles, Phone, BedDouble } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Real Hotel Photos & Visual Tour | Hotel Riwaaz Inn, Lucknow',
  description:
    'Browse verified authentic photographs of the exterior, wood-finish guest rooms, black marble reception, bathrooms, and corridors at Hotel Riwaaz Inn, Sitapur Road, Lucknow.',
};

export default function GalleryPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="VERIFIED PHOTOGRAPHY & VISUAL TOUR"
        title="The Authentic Riwaaz Experience"
        copy="Every photograph presented below was captured on-site at our Sitapur Road property. Explore our real reception, air-conditioned guest rooms, and private ensuite bathrooms."
        breadcrumbs={[{ label: 'Property Gallery' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          {/* Authenticity Certificate Notice */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1.5px solid var(--ref-border-gold)',
              borderRadius: '16px',
              padding: '24px 30px',
              marginBottom: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
              boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--ref-deep-navy)',
                  color: 'var(--ref-royal-gold)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ref-deep-navy)', margin: '0 0 2px' }}>
                  100% Genuine Physical Property Photography
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', fontSize: '13px', margin: 0 }}>
                  Captured at Plot No. 45, Sitapur Road (Kamlabad, Mubarakpur), Lucknow. Click any image to view in full resolution.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <Link
                href="/rooms"
                className="button secondary"
                style={{
                  height: '40px',
                  padding: '0 18px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  borderColor: 'var(--ref-deep-navy)',
                  color: 'var(--ref-deep-navy)',
                  borderRadius: '9999px',
                }}
              >
                <span>View Room Tariffs</span>
              </Link>
            </div>
          </div>

          {/* Interactive Filterable Gallery Grid */}
          <GalleryGrid />
        </div>
      </section>

      {/* Visual Tour Highlights Banner */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div
            style={{
              backgroundColor: 'var(--ref-deep-navy)',
              color: '#FFFFFF',
              borderRadius: '22px',
              padding: '40px',
              border: '1px solid var(--ref-royal-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px',
              flexWrap: 'wrap',
              boxShadow: '0 12px 36px rgba(7, 19, 31, 0.2)',
            }}
          >
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--ref-royal-gold)', textTransform: 'uppercase' }}>
                LIKE WHAT YOU SEE?
              </span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#FFFFFF', margin: '8px 0 8px' }}>
                Reserve Your Stay in Lucknow Today
              </h3>
              <p style={{ color: '#d5d0c7', fontSize: '14px', margin: 0, maxWidth: '560px' }}>
                What you see in our gallery is exactly what you get upon arrival. Connect with our reception team for confirmed availability.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', flexShrink: 0 }}>
              <a
                href={`tel:${tel}`}
                className="button primary"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  fontSize: '12px',
                  fontWeight: 700,
                  backgroundColor: 'var(--ref-royal-gold)',
                  color: 'var(--ref-deep-navy)',
                  borderRadius: '9999px',
                }}
              >
                <Phone size={15} />
                <span>Call {hotel.phone}</span>
              </a>
              <Link
                href="/booking"
                className="button secondary"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: 'var(--ref-royal-gold)',
                  color: '#FFFFFF',
                  borderRadius: '9999px',
                }}
              >
                <span>Book Your Stay</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
