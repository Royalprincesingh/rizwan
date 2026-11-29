import { createHmac, timingSafeEqual, createHash } from 'node:crypto';
import { cookies } from 'next/headers';
export const ADMIN_COOKIE = 'riwaaz_admin';
const ttl = 8*60*60;
function password(){const value=process.env.RIWAAZ_ADMIN_PASSWORD;return value && value.length>=16 ? value : null;}
export function adminConfigured(){return !!password();}
function equal(a:string,b:string){return timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());}
export function verifyPassword(value:string){const p=password();return !!p && equal(value,p);}
function sign(exp:string,p:string){return createHmac('sha256',p).update('riwaaz-admin:'+exp).digest('hex');}
export function makeSession(){const p=password();if(!p)throw Error('Admin password is not configured');const exp=String(Math.floor(Date.now()/1000)+ttl);return exp+'.'+sign(exp,p);}
export function verifySession(value?:string){const p=password();if(!p||!value)return false;const [exp,sig,extra]=value.split('.');return !extra&&/^\d+$/.test(exp||'')&&Number(exp)>Date.now()/1000&&!!sig&&equal(sig,sign(exp,p));}
export async function isAdmin(){return verifySession((await cookies()).get(ADMIN_COOKIE)?.value);}
export function sameOrigin(req:Request){const origin=req.headers.get('origin');if(!origin)return false;try{return new URL(origin).host===req.headers.get('host')||new URL(origin).host===req.headers.get('x-forwarded-host');}catch{return false;}}
export const sessionOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict' as const,path:'/',maxAge:ttl};
