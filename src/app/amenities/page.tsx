import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import MultiPropertyAmenitiesSection from '@/components/MultiPropertyAmenitiesSection';
import { hotel } from '@/data/hotel';
import {
  AirVent,
  Wifi,
  Zap,
  UtensilsCrossed,
  Tv,
  Bath,
  SquareParking,
  Headphones,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  CalendarDays,
  Clock,
  Phone,
  BedDouble,
  Shield,
  Coffee,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Amenities & Facilities | Hotel Riwaaz Inn, Lucknow',
  description:
    'Verified amenities at Hotel Riwaaz Inn, Lucknow: Air conditioned rooms, high-speed Wi-Fi, 24/7 commercial generator power backup, on-site vehicular parking, attached tiled bathrooms, and fresh food service on Sitapur Road.',
};

const amenityCategories = [
  {
    category: 'CLIMATE & POWER INFRASTRUCTURE',
    items: [
      {
        icon: AirVent,
        title: 'Individually Controlled Split AC',
        desc: 'Modern 1.5-ton split climate systems in every guest room, ensuring a cool, quiet, and tranquil sanctuary regardless of the Lucknow heat outside.',
        tag: 'Every Room',
      },
      {
        icon: Zap,
        title: '24/7 Commercial Generator Backup',
        desc: 'Heavy-duty on-site diesel power backup ensuring uninterrupted air conditioning, LED lights, fans, and mobile charging during municipal power cuts.',
        tag: '100% Uptime',
      },
      {
        icon: Wifi,
        title: 'High-Speed Optical Wi-Fi',
        desc: 'Complimentary high-speed wireless internet throughout all rooms, hallways, and reception for seamless business video calls, emails, and streaming.',
        tag: 'Complimentary',
      },
    ],
  },
  {
    category: 'HYGIENE & EN-SUITE PRIVILEGES',
    items: [
      {
        icon: Bath,
        title: 'Private Attached Tiled Bathrooms',
        desc: 'Ensuite bathrooms featuring hygienic tiled finishes, Western commode with jet spray, mirror vanity lighting, and 24/7 hot/cold geyser water.',
        tag: 'Private & Sanitized',
      },
      {
        icon: Sparkles,
        title: 'Sanitized Crisp White Linens',
        desc: 'Freshly laundered white cotton bedsheets, clean duvet covers, and fluffy sanitized pillows replaced prior to every guest check-in.',
        tag: 'Daily Fresh',
      },
      {
        icon: ShieldCheck,
        title: 'Disciplined Daily Housekeeping',
        desc: 'Thorough daily cleaning protocol including floor disinfection, trash clearing, fresh towel replenishment, and meticulous room grooming.',
        tag: 'Strict Hygiene',
      },
    ],
  },
  {
    category: 'SERVICES, DINING & CONVENIENCE',
    items: [
      {
        icon: SquareParking,
        title: 'Secure On-Site Vehicular Parking',
        desc: 'Complimentary, dedicated parking space on the hotel premises for private four-wheelers, two-wheelers, and guest taxi drops with round-the-clock security.',
        tag: 'On-Premises',
      },
      {
        icon: UtensilsCrossed,
        title: 'Wholesome In-Room Dining',
        desc: 'Hygienically prepared homestyle North Indian and authentic Awadhi specialties, hearty breakfasts, and evening snacks served directly to your room.',
        tag: 'Fresh Preparation',
      },
      {
        icon: Headphones,
        title: '24/7 Dedicated Front Desk Concierge',
        desc: 'Warm, attentive front office staff available round the clock to facilitate smooth arrivals, local taxi bookings, wake-up calls, and luggage handling.',
        tag: 'Round-the-Clock',
      },
    ],
  },
];

const serviceSchedules = [
  { service: 'Front Desk Reception & Check-in', timing: '24 Hours Open', detail: 'Round-the-clock staff assistance & nighttime arrival coordination' },
  { service: 'Standard Check-in Time', timing: 'From 12:00 PM', detail: 'Flexible early check-in subject to prior arrangement' },
  { service: 'Standard Check-out Time', timing: 'Until 11:00 AM', detail: 'Late departure extensions available on request' },
  { service: 'In-Room Dining & Kitchen', timing: '7:00 AM – 10:30 PM', detail: 'Breakfast, lunch, evening tea, and dinner served to your room' },
  { service: 'Daily Room Housekeeping', timing: '9:00 AM – 6:00 PM', detail: 'Daily sanitization and linen change routine' },
  { service: 'Commercial Generator Backup', timing: 'Automatic 24/7', detail: 'Seamless switchover within seconds of any grid outage' },
];

export default function AmenitiesPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="FACILITIES & SERVICES"
        title="Comfort Engineered Across Every Lucknow Location"
        copy="Compare property-specific amenities across Hotel Riwaaz Inn — Location 01 and Location 02, backed by our common brand standard of clean AC rooms, 24×7 power backup, and warm Awadhi hospitality."
        breadcrumbs={[{ label: 'Amenities & Facilities' }]}
      />

      <MultiPropertyAmenitiesSection />

      {/* Categorized Facilities Showcase */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>VERIFIED HOSPITALITY STANDARDS</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Comprehensive Hotel Amenities
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              From functional modern essentials to respectful personal service, discover what makes your stay at Riwaaz Inn effortless.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {amenityCategories.map((group, gIdx) => (
              <div key={gIdx}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--ref-royal-gold)',
                      backgroundColor: 'var(--ref-deep-navy)',
                      padding: '6px 14px',
                      borderRadius: '8px',
                    }}
                  >
                    {group.category}
                  </span>
                  <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--ref-border-gold)' }} />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '24px',
                  }}
                >
                  {group.items.map((item, iIdx) => {
                    const Icon = item.icon;
                    return (
                      <article
                        key={iIdx}
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid var(--ref-border-gold)',
                          borderRadius: '18px',
                          padding: '32px 28px',
                          boxShadow: '0 6px 20px rgba(7, 19, 31, 0.04)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                            <div
                              style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                backgroundColor: 'var(--ref-deep-navy)',
                                display: 'grid',
                                placeItems: 'center',
                                color: 'var(--ref-royal-gold)',
                                boxShadow: '0 4px 12px rgba(7, 19, 31, 0.15)',
                              }}
                            >
                              <Icon size={24} />
                            </div>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                color: 'var(--ref-dark-gold)',
                                backgroundColor: 'var(--ref-warm-ivory)',
                                padding: '4px 10px',
                                borderRadius: '6px',
                                border: '1px solid var(--ref-border-gold)',
                              }}
                            >
                              {item.tag}
                            </span>
                          </div>

                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                            {item.title}
                          </h3>
                          <p style={{ color: 'var(--ref-muted-text)', fontSize: '13.5px', lineHeight: '1.65', margin: 0 }}>
                            {item.desc}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Service Schedules & Timings */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>OPERATIONAL SCHEDULES</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Service Timings & Availability
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Clear operating hours for dining, reception, housekeeping, and facilities.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--ref-warm-ivory)',
              border: '1.5px solid var(--ref-border-gold)',
              borderRadius: '20px',
              padding: '36px',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {serviceSchedules.map((sched, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(231, 214, 174, 0.6)',
                    borderRadius: '14px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', color: 'var(--ref-deep-navy)', margin: '0 0 6px' }}>
                      {sched.service}
                    </h4>
                    <p style={{ color: 'var(--ref-muted-text)', fontSize: '12.5px', lineHeight: '1.5', margin: '0 0 12px' }}>
                      {sched.detail}
                    </p>
                  </div>
                  <div style={{ borderTop: '1px solid var(--ref-border-gold)', paddingTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--ref-dark-gold)', fontSize: '12px', fontWeight: 700 }}>
                    <Clock size={13} />
                    <span>{sched.timing}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verification Notice Banner */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)', paddingTop: '20px' }}>
        <div className="shell" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div
            style={{
              backgroundColor: 'var(--ref-deep-navy)',
              color: '#FFFFFF',
              border: '1px solid var(--ref-royal-gold)',
              borderRadius: '22px',
              padding: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px',
              flexWrap: 'wrap',
              boxShadow: '0 12px 36px rgba(7, 19, 31, 0.2)',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ref-royal-gold)', marginBottom: '10px' }}>
                <ShieldCheck size={20} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  GENUINE HOSPITALITY PROMISE
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#FFFFFF', margin: '0 0 10px' }}>
                Have specific room or facility questions?
              </h3>
              <p style={{ color: '#d5d0c7', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                Our 24/7 reception desk will gladly clarify room configurations, early check-in feasibility, or group dining preparations for your upcoming visit.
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
                href="/rooms"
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
                <span>View Rooms</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
