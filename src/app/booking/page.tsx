import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import UnifiedBookingEngine from '@/components/UnifiedBookingEngine';

export const metadata: Metadata = {
  title: 'WhatsApp Booking Enquiry | Hotel Riwaaz Inn — Location 01 & Location 02, Lucknow',
  description:
    'Choose your Hotel Riwaaz Inn location in Lucknow and send stay details to the selected hotel's WhatsApp reception.',
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="DIRECT HOTEL BOOKING ENQUIRY"
        title="Book Your Stay via WhatsApp"
        copy="Choose your preferred location, enter your stay details and send a WhatsApp enquiry directly to the selected hotel. Reception will confirm availability and the final tariff."
        breadcrumbs={[{ label: 'Booking Enquiry' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)', paddingTop: '48px' }}>
        <div className="shell">
          <UnifiedBookingEngine />
        </div>
      </section>
    </>
  );
}
