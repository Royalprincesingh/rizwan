import type {Metadata} from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import AdminLogin from '@/components/AdminLogin';
import {isAdmin,adminConfigured} from '@/lib/adminSession';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Hotel Riwaaz Inn — Admin',robots:{index:false,follow:false}};
export default async function AdminPage(){return await isAdmin()?<AdminDashboardClient/>:<AdminLogin configured={adminConfigured()}/>;}
