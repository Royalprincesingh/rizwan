import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Unified Multi-Property Admin Panel | Hotel Riwaaz Inn, Lucknow',
  description:
    'Manage Hotel Riwaaz Inn properties, rooms, bookings, live pricing, availability calendar, customer CRM, gallery, amenities, payments, and website content from one admin dashboard.',
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
