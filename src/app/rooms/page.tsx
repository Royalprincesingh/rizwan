import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import RoomCards from '@/components/RoomCards';
import { hotel } from '@/data/hotel';
import {
  AirVent,
  Tv,
  Wifi,
  Bath,
  Zap,
  CheckCircle2,
  CalendarCheck,
  ShieldCheck,
  HelpCircle,
  Phone,
  BedDouble,
  Users,
  Clock,
  Sparkles,
  UtensilsCrossed,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Rooms & Suites | Hotel Riwaaz Inn, Lucknow',
  description:
    'Explore authentic room photographs and features at Hotel Riwaaz Inn, Lucknow. Air-conditioned double bed accommodation, attached bathrooms with geyser, high-speed Wi-Fi, and 24/7 power backup on Sitapur Road.',
};

const roomInclusions = [
  { icon: AirVent, label: 'Individually Controlled Split AC', desc: 'Powerful climate control to keep your room tranquil and cool.' },
  { icon: Wifi, label: 'High-Speed Wi-Fi', desc: 'Complimentary wireless internet for seamless remote work and streaming.' },
  { icon: Zap, label: '24/7 Commercial Generator Backup', desc: 'Guarantees uninterrupted AC, lights, fans, and electronic charging.' },
  { icon: Bath, label: 'Private Ensuite Bathroom', desc: 'Hygienic tiled bathrooms with continuous hot/cold geyser water.' },
  { icon: Tv, label: 'Wall-Mounted LED Television', desc: 'Flat-screen TV with entertainment, sports, and news channels.' },
  { icon: UtensilsCrossed, label: 'Fresh In-Room Dining Service', desc: 'Delicious homestyle Awadhi & North Indian preparations served directly.' },
  { icon: Sparkles, label: 'Daily Sanitized Linens & Towels', desc: 'Crisp white cotton bedsheets and sanitized pillow covers replaced daily.' },
  { icon: CheckCircle2, label: 'Daily Housekeeping', desc: 'Disciplined cleaning routines ensuring immaculate cleanliness throughout.' },
];

const comparisonData = [
  { feature: 'Approximate Room Area', deluxe: '~240 sq. ft.', executive: '~280 sq. ft.', classic: '~200 sq. ft.' },
  { feature: 'Bed Configuration', deluxe: 'Double Bed (Comfort Spring)', executive: 'King Size Double Bed', classic: 'Double Bed' },
  { feature: 'Ideal Guest Capacity', deluxe: '2 Adults + 1 Child', executive: '2 - 3 Adults', classic: '1 - 2 Guests' },
  { feature: 'Air Conditioning', deluxe: 'Split AC Included', executive: 'Split AC Included', classic: 'Split AC Included' },
  { feature: 'Private Attached Bathroom', deluxe: 'Yes (with Geyser)', executive: 'Yes (with Geyser & Luxury Tiles)', classic: 'Yes (with Geyser)' },
  { feature: 'Television', deluxe: 'Mounted LED TV', executive: 'Smart LED TV', classic: 'Mounted LED TV' },
  { feature: 'High-Speed Wi-Fi', deluxe: 'Complimentary', executive: 'Complimentary', classic: 'Complimentary' },
  { feature: '24/7 Generator Power Backup', deluxe: 'Full Backup', executive: 'Full Backup', classic: 'Full Backup' },
  { feature: 'In-Room Dining Service', deluxe: 'Available', executive: 'Available with Priority Service', classic: 'Available' },
];

export default function RoomsPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="ACCOMMODATION & TARIFFS"
        title="Comfortable Rooms, Honestly Photographed"
        copy="Every room features authentic wood-finish aesthetics, attached private bathroom with hot geyser water, split air conditioning, and 24/7 power backup on Sitapur Road, Lucknow."
        breadcrumbs={[{ label: 'Rooms & Suites' }]}
      />

      {/* Main Room Cards Grid */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>CURATED ROOM CATEGORIES</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Choose Your Accommodation
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              From corporate business stays to family visits opposite BM Hospital, choose the ideal room for your dates.
            </p>
          </div>
          <RoomCards />
        </div>
      </section>

      {/* Room Comparison Table */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>DETAILED SPECIFICATIONS</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Room Features Comparison
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              A transparent side-by-side overview of our accommodation options.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--ref-warm-ivory)',
              border: '1.5px solid var(--ref-border-gold)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(7, 19, 31, 0.04)',
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--ref-deep-navy)', color: '#FFFFFF' }}>
                    <th style={{ padding: '18px 24px', fontFamily: 'var(--font-serif)', fontSize: '15px' }}>Feature / Inclusions</th>
                    <th style={{ padding: '18px 24px', fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--ref-royal-gold)' }}>Deluxe Double Room</th>
                    <th style={{ padding: '18px 24px', fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--ref-royal-gold)' }}>Executive King Room</th>
                    <th style={{ padding: '18px 24px', fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--ref-royal-gold)' }}>Classic Guest Room</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#FFFFFF' : 'var(--ref-warm-ivory)',
                        borderBottom: '1px solid rgba(231, 214, 174, 0.4)',
                        fontSize: '13.5px',
                      }}
                    >
                      <td style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--ref-deep-navy)' }}>{row.feature}</td>
                      <td style={{ padding: '16px 24px', color: 'var(--ref-dark-text)' }}>{row.deluxe}</td>
                      <td style={{ padding: '16px 24px', color: 'var(--ref-dark-text)', fontWeight: 500 }}>{row.executive}</td>
                      <td style={{ padding: '16px 24px', color: 'var(--ref-dark-text)' }}>{row.classic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included In Every Stay */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>EVERY STAY INCLUDES</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Standard Room Privileges
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Every guest at Hotel Riwaaz Inn enjoys these essential hospitality comforts with zero hidden fees.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '22px',
            }}
          >
            {roomInclusions.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--ref-border-gold)',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(244, 196, 94, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--ref-dark-gold)',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ref-deep-navy)', margin: '0 0 6px' }}>
                      {item.label}
                    </h4>
                    <p style={{ color: 'var(--ref-muted-text)', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Tariff Inquiry Banner */}
          <div
            style={{
              marginTop: '56px',
              backgroundColor: 'var(--ref-deep-navy)',
              color: '#FFFFFF',
              borderRadius: '20px',
              padding: '36px 40px',
              border: '1px solid var(--ref-royal-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              boxShadow: '0 12px 36px rgba(7, 19, 31, 0.2)',
            }}
          >
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--ref-royal-gold)', textTransform: 'uppercase' }}>
                DIRECT TARIFF GUARANTEE
              </span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: '#FFFFFF', margin: '8px 0 8px' }}>
                Looking for the best guaranteed rate for your dates?
              </h3>
              <p style={{ color: '#d5d0c7', fontSize: '14px', margin: 0, maxWidth: '620px' }}>
                Skip third-party commission charges. Speak directly to our front desk for confirmed room availability and seasonal corporate discounts.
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
                <CalendarCheck size={15} />
                <span>Online Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
