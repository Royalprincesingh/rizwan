import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, adminConfigured, verifyPasswordAsync, makeSession, sameOrigin, sessionOptions } from '@/lib/adminSession';
export const runtime='nodejs';
let failures=0, resetAt=0;
export async function POST(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:'Invalid origin'},{status:403});
 if(!adminConfigured())return NextResponse.json({error:'Admin access is not configured on the server.'},{status:503});
 if(Date.now()>resetAt){failures=0;resetAt=Date.now()+60_000;}
 if(failures>=10)return NextResponse.json({error:'Too many attempts. Try again shortly.'},{status:429});
 try{
   const body=await req.json();
   const valid = typeof body.password === 'string' && body.password.length <= 1024 && (await verifyPasswordAsync(body.password));
   if(!valid){failures++;return NextResponse.json({error:'Invalid password'},{status:401});}
   failures=0;
   const res=NextResponse.json({ok:true});
   res.cookies.set(ADMIN_COOKIE,makeSession(),sessionOptions);return res;
 }catch{return NextResponse.json({error:'Invalid login request'},{status:400});}
}
export async function DELETE(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:'Invalid origin'},{status:403});
 const res=NextResponse.json({ok:true});res.cookies.set(ADMIN_COOKIE,'',{...sessionOptions,maxAge:0});return res;
}
