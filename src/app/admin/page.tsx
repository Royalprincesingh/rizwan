'use client';

import { useState, useEffect } from 'react';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import AdminLogin from '@/components/AdminLogin';

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    const session =
      typeof window !== 'undefined'
        ? localStorage.getItem('riwaaz_admin_session') ||
          sessionStorage.getItem('riwaaz_admin_session')
        : null;
    setAuthed(!!session);
  }, []);

  if (authed === null) return null;
  return authed ? <AdminDashboardClient /> : <AdminLogin configured={true} />;
}
