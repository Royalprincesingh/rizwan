import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import UnifiedBookingEngine from '@/components/UnifiedBookingEngine';

export const metadata: Metadata = {
  title: 'Unified Online Booking | Hotel Riwaaz Inn — Location 01 & Location 02, Lucknow',
  description:
    'Book directly across both Hotel Riwaaz Inn locations in Lucknow. Select dates, compare both hotels side-by-side, pick available rooms, apply offers, and get instant confirmation.',
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="UNIFIED MULTI-PROPERTY RESERVATION SYSTEM"
        title="Find & Confirm Your Stay"
        copy="Select your stay dates, compare availability across Hotel Riwaaz Inn Location 01 and Location 02, choose your preferred room category, and receive instant direct confirmation."
        breadcrumbs={[{ label: 'Online Booking' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)', paddingTop: '48px' }}>
        <div className="shell">
          <UnifiedBookingEngine />
        </div>
      </section>
    </>
  );
}
