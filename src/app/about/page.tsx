import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import { hotel } from '@/data/hotel';
import {
  ShieldCheck,
  CheckCircle2,
  Heart,
  MapPin,
  Clock,
  Sparkles,
  BedDouble,
  ArrowRight,
  Phone,
  Navigation,
  Building,
  Award,
  Zap,
  Coffee,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Hotel Riwaaz Inn | Lucknow Hospitality & Story',
  description:
    'Discover the story of Hotel Riwaaz Inn, Lucknow. Experience genuine Awadhi hospitality, modern comfort, and verified amenities on Sitapur Road opposite BM Hospital.',
};

const pillars = [
  {
    icon: Heart,
    title: 'Awadhi Tehzeeb & Hospitality',
    desc: 'Riwaaz means timeless tradition. We honour Lucknow’s celebrated culture of grace, attentiveness, and heartfelt personal hospitality from the moment you step into our reception.',
  },
  {
    icon: Sparkles,
    title: 'Impeccable Cleanliness',
    desc: 'Every room is freshly prepared prior to arrival with crisp white linens, sanitized tiled bathrooms, fresh towels, and disciplined daily housekeeping.',
  },
  {
    icon: MapPin,
    title: 'Prime Sitapur Road Highway Access',
    desc: 'Situated right on the main Sitapur Road directly opposite BM Hospital in Kamlabad, Mubarakpur — offering easy ingress for private cars, taxis, and public transit.',
  },
  {
    icon: ShieldCheck,
    title: '100% Honest & Verified Stays',
    desc: 'Transparent pricing with zero hidden surcharges or middleman markups. Every room feature and photograph displayed on our website is genuine and captured on-site.',
  },
];

const transitMatrix = [
  { destination: 'BM Hospital (Directly Opposite)', distance: '0 km', time: '1 min walk', type: 'Medical Landmark' },
  { destination: 'Engineering College Chauraha', distance: '3.5 km', time: '7–10 mins drive', type: 'Highway Transit' },
  { destination: 'Bara Imambara & Rumi Darwaza', distance: '8.5 km', time: '18–22 mins drive', type: 'Old Lucknow Heritage' },
  { destination: 'Chowk Chikankari Bazaars', distance: '8.8 km', time: '20–25 mins drive', type: 'Culture & Shopping' },
  { destination: 'Hazratganj City Center', distance: '11 km', time: '25–30 mins drive', type: 'Commercial Heart' },
  { destination: 'Lucknow Charbagh Railway Station', distance: '12 km', time: '28–35 mins drive', type: 'Railway Terminal' },
  { destination: 'Chaudhary Charan Singh Airport (LKO)', distance: '25 km', time: '45–55 mins drive', type: 'International Airport' },
];

export default function AboutPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="ABOUT HOTEL RIWAAZ INN"
        title="A Welcome Shaped by Warmth, Grace & Tradition"
        copy="An independent boutique sanctuary in Lucknow, dedicated to one principle: your peace of mind, genuine comfort, and respectful hospitality come first."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Philosophy & Story Section */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell editorial">
          <div
            className="arch-image"
            role="img"
            aria-label="Hotel Riwaaz Inn Reception Interior"
            style={{
              backgroundImage: "url('/images/editorial/hero-reception-desktop.webp')",
              borderRadius: '24px',
              minHeight: '520px',
            }}
          />
          <div className="editorial-copy">
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>OUR HERITAGE & PHILOSOPHY</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)', fontSize: 'clamp(2.4rem, 4vw, 3.8rem)' }}>
              Comfort Without Complication
            </h2>
            <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.75', margin: '20px 0' }}>
              The word <strong>Riwaaz</strong> signifies timeless customs — the thoughtful courtesies that
              transform a simple overnight stop into a cherished Awadhi welcome. Situated conveniently on
              Sitapur Road in Kamlabad, Mubarakpur, Hotel Riwaaz Inn was conceived to fulfill the needs
              of modern travellers: immaculate cleanliness, functioning air conditioning, dependable power
              backup, and cordial staff who truly care.
            </p>
            <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.75', marginBottom: '24px' }}>
              Unlike mass online aggregator listings with misleading photographs and surprise cancellation
              fees, we operate on complete honesty: every photograph, room dimension, and facility shown on
              this website was verified directly on our premises.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link
                href="/rooms"
                className="button primary"
                style={{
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
                <BedDouble size={16} />
                <span>Explore Accommodation</span>
              </Link>
              <a
                href={`tel:${tel}`}
                className="button secondary"
                style={{
                  height: '48px',
                  padding: '0 24px',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: 'var(--ref-deep-navy)',
                  color: 'var(--ref-deep-navy)',
                  borderRadius: '9999px',
                }}
              >
                <Phone size={15} />
                <span>Speak to Reception</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars Grid */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>CORE VALUES</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                The Riwaaz Hospitality Standard
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Four non-negotiable promises that guarantee every guest a dependable and restful stay.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '26px' }}>
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <article
                  key={i}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--ref-border-gold)',
                    borderRadius: '20px',
                    padding: '36px 30px',
                    boxShadow: '0 8px 24px rgba(7, 19, 31, 0.04)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '14px',
                      backgroundColor: 'var(--ref-deep-navy)',
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--ref-royal-gold)',
                      marginBottom: '22px',
                      boxShadow: '0 4px 14px rgba(7, 19, 31, 0.15)',
                    }}
                  >
                    <Icon size={26} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', marginBottom: '12px' }}>
                    {p.title}
                  </h3>
                  <p style={{ color: 'var(--ref-muted-text)', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>
                    {p.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategic Location Advantage & Transit Matrix */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>STRATEGIC SITAPUR ROAD LOCATION</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Effortless Connectivity Across Lucknow
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Located right on National Highway 24 (Sitapur Road) opposite BM Hospital, Hotel Riwaaz Inn
              connects directly to heritage monuments, medical centers, and highway corridors.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--ref-warm-ivory)',
              border: '1px solid var(--ref-border-gold)',
              borderRadius: '22px',
              padding: '36px',
              overflowX: 'auto',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {transitMatrix.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(231, 214, 174, 0.6)',
                    borderRadius: '14px',
                    padding: '20px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--ref-dark-gold)',
                        display: 'block',
                        marginBottom: '6px',
                      }}
                    >
                      {item.type}
                    </span>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ref-deep-navy)', margin: '0 0 10px' }}>
                      {item.destination}
                    </h4>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--ref-border-gold)', paddingTop: '12px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ref-deep-navy)' }}>
                      {item.distance}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--ref-dark-gold)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={13} />
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Property Identity Box */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)', paddingTop: '20px' }}>
        <div className="shell" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div
            style={{
              border: '1.5px solid var(--ref-border-gold)',
              borderRadius: '22px',
              padding: '44px 40px',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 10px 30px rgba(7, 19, 31, 0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--ref-deep-navy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldCheck size={24} color="var(--ref-royal-gold)" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--ref-deep-navy)', margin: 0 }}>
                  Verified Physical Property Credentials
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', fontSize: '13px', margin: '4px 0 0' }}>
                  Confirmed on-site at Kamlabad, Mubarakpur, Sitapur Road
                </p>
              </div>
            </div>

            <p style={{ color: 'var(--ref-muted-text)', fontSize: '14.5px', lineHeight: '1.75', marginBottom: '28px' }}>
              All hotel details, operational facilities, and photography presented across this website
              have been authenticated from on-site building signage and active operational records. We
              welcome personal visits, corporate accounts, and family inspections anytime.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '22px' }}>
              <div style={{ backgroundColor: 'var(--ref-warm-ivory)', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--ref-border-gold)' }}>
                <strong style={{ display: 'block', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--ref-dark-gold)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Registered Address
                </strong>
                <span style={{ fontSize: '13px', color: 'var(--ref-deep-navy)', fontWeight: 500 }}>
                  Plot No. 45, Sitapur Rd, Opp. BM Hospital, Kamlabad, Lucknow
                </span>
              </div>
              <div style={{ backgroundColor: 'var(--ref-warm-ivory)', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--ref-border-gold)' }}>
                <strong style={{ display: 'block', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--ref-dark-gold)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  24/7 Telephone Lines
                </strong>
                <span style={{ fontSize: '13px', color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
                  {hotel.phone} / {hotel.secondaryPhone}
                </span>
              </div>
              <div style={{ backgroundColor: 'var(--ref-warm-ivory)', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--ref-border-gold)' }}>
                <strong style={{ display: 'block', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--ref-dark-gold)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Front Desk Hours
                </strong>
                <span style={{ fontSize: '13px', color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
                  Round-the-Clock (24 Hours Open)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
