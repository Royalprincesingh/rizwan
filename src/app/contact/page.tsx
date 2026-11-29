import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import MultiPropertyContactClient from '@/components/MultiPropertyContactClient';

export const metadata: Metadata = {
  title: 'Contact Us & Property Maps | Hotel Riwaaz Inn, Lucknow',
  description:
    'Separate 24/7 front desk phone numbers, email addresses, and Google Maps directions for both Hotel Riwaaz Inn locations in Lucknow.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT CHANNELS & GPS LOCATIONS"
        title="Connect With Our Lucknow Properties"
        copy="Each Hotel Riwaaz Inn property maintains its own dedicated 24×7 reception line, WhatsApp desk, and Google Maps coordinates."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />
      <MultiPropertyContactClient />
      <CTA />
    </>
  );
}
