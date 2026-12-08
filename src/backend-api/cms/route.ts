import {NextResponse} from 'next/server';
import {readCmsStore,writeCmsStore} from '@/lib/cmsServerStore';
import {isAdmin,sameOrigin} from '@/lib/adminSession';
import {CmsDatabase,initialCmsDatabase} from '@/data/multiPropertyData';
import { publicProperty } from '@/lib/publicProperty';
export const dynamic='force-dynamic';
export async function GET(){
 try {
 const db=await readCmsStore();
 const data=await isAdmin()?db:{brandContent:db.brandContent,properties:db.properties.filter(p=>p.active).map(publicProperty),offers:db.offers.filter(o=>o.active),bookings:[],customers:[]};
 return NextResponse.json(data,{headers:{'Cache-Control':'private, no-store'}});
 } catch (err) {
 console.error('API /api/cms GET error:', err);
 return NextResponse.json({error:'CMS data could not be read'},{status:500});
 }
}
export async function PUT(request:Request){
 if(!await isAdmin()||!sameOrigin(request))return NextResponse.json({error:'Unauthorized'},{status:403});
 try{const body=await request.json() as CmsDatabase;if(!body||!Array.isArray(body.properties)||!Array.isArray(body.bookings)||!Array.isArray(body.customers)||!Array.isArray(body.offers))return NextResponse.json({error:'Invalid CMS payload'},{status:400});return NextResponse.json(await writeCmsStore(body));}catch{return NextResponse.json({error:'Unable to save CMS data'},{status:500});}
}
export async function DELETE(request:Request){
 if(!await isAdmin()||!sameOrigin(request))return NextResponse.json({error:'Unauthorized'},{status:403});
 try{return NextResponse.json(await writeCmsStore(structuredClone(initialCmsDatabase)));}catch{return NextResponse.json({error:'Unable to reset CMS data'},{status:500});}
}
