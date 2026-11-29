import type { Metadata } from 'next';
import PropertiesOverviewClient from '@/components/PropertiesOverviewClient';

export const metadata: Metadata = {
  title: 'Our Properties | Hotel Riwaaz Inn, Lucknow — Location 01 & Location 02',
  description:
    'Explore both Hotel Riwaaz Inn properties in Lucknow. Separate rooms, live tariffs, photo galleries, amenities, phone numbers, and Google Maps under one brand.',
};

export default function PropertiesPage() {
  return <PropertiesOverviewClient />;
}
