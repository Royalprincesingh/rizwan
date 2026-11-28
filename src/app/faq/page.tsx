import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import FaqAccordion from '@/components/FaqAccordion';
import { faqs } from '@/data/faq';
import { hotel } from '@/data/hotel';
import {
  Phone,
  MessageCircle,
  HelpCircle,
  Clock,
  ShieldCheck,
  FileText,
  CheckCircle2,
  AlertCircle,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'FAQs & Hotel Policies | Hotel Riwaaz Inn, Lucknow',
  description:
    'Frequently asked questions and verified guest policies for stays at Hotel Riwaaz Inn, Lucknow: tariffs, check-in times, accepted government photo IDs, and amenities.',
};

const policyHighlights = [
  {
    icon: Clock,
    title: 'Check-in & Check-out Timings',
    desc: 'Check-in from 12:00 PM (Noon) onwards · Check-out until 11:00 AM. Early check-in or late check-out is subject to room availability upon prior coordination.',
  },
  {
    icon: ShieldCheck,
    title: 'Valid Government Photo ID',
    desc: 'All adult guests must present an original physical or DigiLocker Govt Photo ID (Aadhaar, Driving License, Passport, or Voter ID). PAN cards are not accepted.',
  },
  {
    icon: Zap,
    title: '24/7 Generator Power Backup',
    desc: 'Commercial diesel generator operates round the clock, ensuring uninterrupted air conditioning, lighting, fans, and device charging points.',
  },
  {
    icon: FileText,
    title: 'Direct Tariffs & Transparent Pricing',
    desc: 'Zero booking commissions or surprise check-in fees. Speak directly with our front desk for best guaranteed rates.',
  },
];

export default function FaqPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Clear Answers, Transparent Policies"
        copy="Everything you need to know about tariffs, arrival schedules, room inclusions, and hotel terms at Hotel Riwaaz Inn, Sitapur Road."
        breadcrumbs={[{ label: 'FAQs & Policies' }]}
      />

      {/* Quick Policy Reference Cards */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', paddingBottom: '20px' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>ESSENTIAL POLICIES AT A GLANCE</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Key Stay Guidelines
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Important policies to ensure a smooth, comfortable arrival and hassle-free departure.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '22px' }}>
            {policyHighlights.map((pol, idx) => {
              const Icon = pol.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--ref-warm-ivory)',
                    border: '1px solid var(--ref-border-gold)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--ref-deep-navy)',
                      color: 'var(--ref-royal-gold)',
                      display: 'grid',
                      placeItems: 'center',
                      marginBottom: '16px',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ref-deep-navy)', marginBottom: '8px' }}>
                    {pol.title}
                  </h3>
                  <p style={{ color: 'var(--ref-muted-text)', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                    {pol.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell">
          <div className="section-heading" style={{ marginBottom: '40px' }}>
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>COMPLETE QUESTIONS & ANSWERS</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Everything You Might Wonder
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Click any question below to expand our official answer.
            </p>
          </div>

          <FaqAccordion faqs={faqs} />

          {/* 24/7 Front Desk Help Card */}
          <div
            style={{
              marginTop: '60px',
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ref-royal-gold)', marginBottom: '8px' }}>
                <HelpCircle size={18} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  24/7 GUEST SUPPORT
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#fff', margin: '0 0 8px' }}>
                Have a question not covered here?
              </h3>
              <p style={{ color: '#d5d0c7', fontSize: '14px', margin: 0, maxWidth: '580px', lineHeight: '1.6' }}>
                Our reception team is available 24/7 to answer room questions, provide driving navigation, or arrange custom check-in requirements.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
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

              <a
                href="https://wa.me/918765000122?text=Hello%20Hotel%20Riwaaz%20Inn,%20I%20have%20a%20question%20regarding%20a%20stay."
                target="_blank"
                rel="noopener noreferrer"
                className="button secondary"
                style={{
                  height: '48px',
                  padding: '0 22px',
                  fontSize: '12px',
                  fontWeight: 700,
                  borderColor: 'var(--ref-royal-gold)',
                  color: '#FFFFFF',
                  borderRadius: '9999px',
                }}
              >
                <MessageCircle size={15} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
