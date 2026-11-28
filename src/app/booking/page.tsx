import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import BookingForm from '@/components/BookingForm';
import { hotel } from '@/data/hotel';
import { ShieldCheck, Phone, Mail, MapPin, CheckCircle2, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Booking Enquiry & Tariff | Hotel Riwaaz Inn, Lucknow',
  description:
    'Send a room enquiry directly to Hotel Riwaaz Inn, Lucknow. Transparent tariffs, zero booking fees, and prompt front desk confirmation for your stay on Sitapur Road.',
};

export default function BookingPage() {
  const tel = hotel.phone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="BOOKING ENQUIRY & TARIFF"
        title="Begin With Your Dates"
        copy="Prepare a clear enquiry directly with Hotel Riwaaz Inn. No hidden commissions, no artificial booking timers, and zero surprises on arrival."
        breadcrumbs={[{ label: 'Booking Enquiry' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell form-grid" style={{ alignItems: 'start' }}>
          {/* Left Column: Hospitality Guidance */}
          <div className="editorial-copy">
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>DIRECT BOOKING GUARANTEE</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)', fontSize: 'clamp(2.2rem, 3.5vw, 3rem)' }}>
              A Simple, Honest Enquiry
            </h2>
            <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.7', margin: '20px 0' }}>
              Fill in your stay dates, room requirement, and guest count. Our front desk staff will
              promptly respond with available room options and our best direct tariffs.
            </p>

            {/* Direct Contact Card */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--ref-border-gold)',
                borderRadius: '16px',
                padding: '28px',
                marginTop: '28px',
                boxShadow: '0 4px 18px rgba(7, 19, 31, 0.04)',
              }}
            >
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--ref-deep-navy)', margin: '0 0 16px' }}>
                Need Immediate Confirmation?
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={18} color="var(--ref-dark-gold)" />
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--ref-muted-text)', display: 'block', textTransform: 'uppercase' }}>
                      Call Reception
                    </span>
                    <a href={`tel:${tel}`} style={{ fontWeight: 600, color: 'var(--ref-deep-navy)' }}>
                      {hotel.phone}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={18} color="var(--ref-dark-gold)" />
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--ref-muted-text)', display: 'block', textTransform: 'uppercase' }}>
                      Official Email
                    </span>
                    <a href={`mailto:${hotel.email}`} style={{ fontWeight: 600, color: 'var(--ref-deep-navy)' }}>
                      {hotel.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={18} color="var(--ref-dark-gold)" />
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--ref-muted-text)', display: 'block', textTransform: 'uppercase' }}>
                      Location
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--ref-dark-text)' }}>
                      Opposite BM Hospital, Sitapur Road, Lucknow
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stay Policies Summary */}
            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ref-muted-text)' }}>
                <CheckCircle2 size={16} color="var(--ref-royal-gold)" />
                <span>Standard check-in from 12:00 PM (flexible on prior coordination)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ref-muted-text)' }}>
                <CheckCircle2 size={16} color="var(--ref-royal-gold)" />
                <span>Valid Government Photo ID required at check-in for all adult guests</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ref-muted-text)' }}>
                <CheckCircle2 size={16} color="var(--ref-royal-gold)" />
                <span>Zero cancellation penalties when notified 24 hours in advance</span>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <BookingForm />
        </div>
      </section>
    </>
  );
}
