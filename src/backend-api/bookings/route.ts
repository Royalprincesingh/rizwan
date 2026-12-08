import {NextResponse} from 'next/server';
import {readCmsStore} from '@/lib/cmsServerStore';
import {isAdmin} from '@/lib/adminSession';
export const dynamic='force-dynamic';
export async function GET(){
  if(!await isAdmin())return NextResponse.json({error:'Unauthorized'},{status:403});
  const db = await readCmsStore();
  return NextResponse.json(db.bookings,{headers:{'Cache-Control':'private, no-store'}});
}
export async function POST(){return NextResponse.json({error:'Online reservations are disabled. Please use the WhatsApp booking enquiry form.'},{status:410});}
