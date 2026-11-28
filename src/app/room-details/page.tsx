import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import { hotel } from '@/data/hotel';
import {
  AirVent,
  Tv,
  Wifi,
  Bath,
  Zap,
  CheckCircle2,
  CalendarDays,
  ShieldCheck,
  Phone,
  BedDouble,
  Users,
  Clock,
  ArrowRight,
  UtensilsCrossed,
  Sparkles,
  Lock,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Room Details & Specifications | Hotel Riwaaz Inn, Lucknow',
  description:
    'Comprehensive specifications, real photos, attached bathroom details, and direct tariffs for deluxe air-conditioned guest rooms at Hotel Riwaaz Inn, Sitapur Road, Lucknow.',
};

const roomSpecs = [
  { label: 'Room Dimensions', value: '~240 sq. ft. living area', sub: 'Spacious layout with high ceiling' },
  { label: 'Bed Configuration', value: 'Comfort Double / King Bed', sub: 'Premium mattress with fresh white duvet' },
  { label: 'Air Conditioning', value: '1.5 Ton Split AC', sub: 'Individually remote controlled climate' },
  { label: 'Bathroom Facility', value: 'Private Ensuite Tiled Bath', sub: 'Continuous 24/7 hot & cold geyser water' },
  { label: 'Power Backup', value: '24/7 Commercial Generator', sub: 'Uninterrupted power for AC and charging' },
  { label: 'Entertainment', value: 'Mounted Flat LED TV', sub: 'Cable & satellite entertainment channels' },
  { label: 'Internet', value: 'High-Speed Wi-Fi', sub: 'Complimentary high-speed coverage' },
  { label: 'In-Room Dining', value: 'Fresh Food Service', sub: 'Breakfast, North Indian & Awadhi cuisine' },
];

const bathroomFeatures = [
  'Hygienic modern floor & wall tiles',
  'Dedicated electrical water geyser for instant hot water',
  'Sanitized Western commode with jet spray',
  'Vanity mirror with bright grooming lighting',
  'Freshly laundered cotton bath towels',
  'Complimentary essential guest toiletries',
];

export default function RoomDetailsPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="ROOM SPECIFICATIONS & AMENITIES"
        title="Deluxe Double Air-Conditioned Room"
        copy="Detailed specifications, attached bathroom features, and real on-site photography for our most popular accommodation at Hotel Riwaaz Inn, Sitapur Road."
        breadcrumbs={[
          { label: 'Rooms & Suites', href: '/rooms' },
          { label: 'Deluxe Double Room' },
        ]}
      />

      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '48px', alignItems: 'start' }}>
            {/* Left Column: Visual Gallery Showcase */}
            <div>
              <div
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1px solid var(--ref-border-gold)',
                  boxShadow: '0 12px 32px rgba(7, 19, 31, 0.08)',
                  position: 'relative',
                }}
              >
                <img
                  src="/images/hotel/property-03.webp"
                  alt="Hotel Riwaaz Inn Deluxe Guest Room Main View"
                  style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    backgroundColor: 'rgba(7, 19, 31, 0.85)',
                    backdropFilter: 'blur(8px)',
                    color: 'var(--ref-royal-gold)',
                    border: '1px solid rgba(244, 196, 94, 0.4)',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Verified Photo</span>
                </div>
              </div>

              {/* Thumbnail Angles */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginTop: '16px' }}>
                <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--ref-border-gold)' }}>
                  <img
                    src="/images/hotel/property-07.webp"
                    alt="Wood finish room perspective"
                    style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--ref-border-gold)' }}>
                  <img
                    src="/images/hotel/property-08.webp"
                    alt="Mounted LED TV and AC angle"
                    style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--ref-border-gold)' }}>
                  <img
                    src="/images/hotel/property-10.webp"
                    alt="Attached clean bathroom"
                    style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                  />
                </div>
              </div>

              {/* Private Bathroom Features Box */}
              <div
                style={{
                  marginTop: '36px',
                  backgroundColor: 'var(--ref-warm-ivory)',
                  border: '1px solid var(--ref-border-gold)',
                  borderRadius: '20px',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                  <Bath size={22} color="var(--ref-dark-gold)" />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', margin: 0 }}>
                    Attached Ensuite Bathroom
                  </h3>
                </div>
                <p style={{ color: 'var(--ref-muted-text)', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
                  Every room at Hotel Riwaaz Inn features an attached, completely private bathroom designed with hygiene and continuous comfort as top priorities.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {bathroomFeatures.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: 'var(--ref-deep-navy)' }}>
                      <CheckCircle2 size={16} color="var(--ref-royal-gold)" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Specifications & Direct Booking Actions */}
            <div>
              <div style={{ marginBottom: '28px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--ref-dark-gold)',
                    backgroundColor: 'var(--ref-warm-ivory)',
                    padding: '4px 14px',
                    borderRadius: '20px',
                    border: '1px solid var(--ref-border-gold)',
                    display: 'inline-block',
                    marginBottom: '12px',
                  }}
                >
                  MOST POPULAR ROOM
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--ref-deep-navy)', margin: '0 0 10px' }}>
                  Deluxe Double Bed Room
                </h2>
                <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.7', margin: 0 }}>
                  Warm wood-finish paneling, calming golden interior lighting, and dedicated workstations. Ideal for solo executives, couples, and family visits opposite BM Hospital.
                </p>
              </div>

              {/* Specifications Grid */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid var(--ref-border-gold)',
                  borderRadius: '20px',
                  padding: '28px',
                  boxShadow: '0 6px 20px rgba(7, 19, 31, 0.04)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px',
                  marginBottom: '32px',
                }}
              >
                {roomSpecs.map((spec, i) => (
                  <div key={i} style={{ borderBottom: '1px solid rgba(231, 214, 174, 0.4)', paddingBottom: '14px' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ref-dark-gold)', fontWeight: 700, display: 'block', marginBottom: '2px' }}>
                      {spec.label}
                    </span>
                    <strong style={{ fontSize: '14.5px', color: 'var(--ref-deep-navy)', display: 'block' }}>
                      {spec.value}
                    </strong>
                    <span style={{ fontSize: '12px', color: 'var(--ref-muted-text)' }}>
                      {spec.sub}
                    </span>
                  </div>
                ))}
              </div>

              {/* Booking Actions & Direct Contact Card */}
              <div
                style={{
                  backgroundColor: 'var(--ref-deep-navy)',
                  color: '#FFFFFF',
                  borderRadius: '22px',
                  padding: '36px',
                  border: '1px solid var(--ref-royal-gold)',
                  boxShadow: '0 12px 36px rgba(7, 19, 31, 0.25)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ref-royal-gold)', marginBottom: '8px' }}>
                  <Sparkles size={16} />
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    DIRECT BOOKING GUARANTEE
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#FFFFFF', margin: '0 0 10px' }}>
                  Book Directly for Best Tariffs
                </h3>
                <p style={{ color: '#d5d0c7', fontSize: '14px', lineHeight: '1.65', marginBottom: '24px' }}>
                  Our reception team confirms room availability instantly with no third-party markups. Flexible check-in options available upon prior coordination.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <a
                    href={`tel:${tel}`}
                    className="button primary"
                    style={{
                      height: '52px',
                      fontSize: '13px',
                      fontWeight: 700,
                      backgroundColor: 'var(--ref-royal-gold)',
                      color: 'var(--ref-deep-navy)',
                      borderRadius: '9999px',
                      justifyContent: 'center',
                      boxShadow: '0 4px 16px rgba(244, 196, 94, 0.35)',
                    }}
                  >
                    <Phone size={16} />
                    <span>Call Front Desk: {hotel.phone}</span>
                  </a>

                  <Link
                    href="/booking"
                    className="button secondary"
                    style={{
                      height: '52px',
                      fontSize: '13px',
                      fontWeight: 700,
                      borderColor: 'rgba(244, 196, 94, 0.6)',
                      color: '#FFFFFF',
                      borderRadius: '9999px',
                      justifyContent: 'center',
                    }}
                  >
                    <CalendarDays size={16} />
                    <span>Send Online Reservation Enquiry</span>
                  </Link>

                  <a
                    href={`https://wa.me/918765000122?text=Hello%20Hotel%20Riwaaz%20Inn,%20I%20am%20interested%20in%20booking%20the%20Deluxe%20Double%20Room.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button"
                    style={{
                      height: '46px',
                      fontSize: '12px',
                      fontWeight: 600,
                      backgroundColor: '#25D366',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '9999px',
                      justifyContent: 'center',
                    }}
                  >
                    <MessageCircle size={15} />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)', marginTop: '24px', paddingTop: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12.5px', color: '#c2bcaf' }}>
                  <Clock size={15} color="var(--ref-royal-gold)" />
                  <span>Check-in: 12:00 PM · Check-out: 11:00 AM · 24/7 Front Desk</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
