'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Home,Building2,BedDouble,Phone,CalendarDays} from 'lucide-react';
export default function MobileBar(){
 const pathname=usePathname();
 if(pathname==='/admin'||pathname?.startsWith('/admin/'))return null;
 return <nav className="mp-sticky-mobile-bar" aria-label="Mobile sticky navigation">
 <Link href="/" className={'mp-mobile-tab '+(pathname==='/'?'active':'')}><Home size={18}/><span>Home</span></Link>
 <Link href="/properties" className={'mp-mobile-tab '+(pathname?.startsWith('/properties')?'active':'')}><Building2 size={18}/><span>Hotels</span></Link>
 <Link href="/rooms" className={'mp-mobile-tab '+(pathname?.startsWith('/rooms')?'active':'')}><BedDouble size={18}/><span>Rooms</span></Link>
 <button type="button" className="mp-mobile-tab mp-mobile-tab-btn" onClick={()=>window.dispatchEvent(new Event('riwaaz-select-contact'))}><Phone size={18}/><span>Call</span></button>
 <Link href="/booking" className={'mp-mobile-tab book-cta '+(pathname?.startsWith('/booking')?'active':'')}><CalendarDays size={18}/><span>Book</span></Link>
 </nav>;
}
