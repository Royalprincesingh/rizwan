import type { Metadata } from 'next';
import MultiPropertyHomeClient from '@/components/MultiPropertyHomeClient';

export const metadata: Metadata = {
  title: 'Hotel Riwaaz Inn, Lucknow | Two Locations. One Exceptional Experience.',
  description:
    'Welcome to Hotel Riwaaz Inn, Lucknow. Explore Location 01 (Sitapur Road) and Location 02 (Gomti Nagar) under one brand and one unified direct booking system.',
};

export default function HomePage() {
  return <MultiPropertyHomeClient />;
}
