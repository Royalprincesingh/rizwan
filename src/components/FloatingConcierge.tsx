'use client';

import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import {Phone,ArrowUp,MessageCircle,X,MapPin} from 'lucide-react';
import {useCms} from '@/context/CmsContext';
import {normalizeWhatsApp,buildWhatsAppUrl} from '@/lib/whatsappBooking.mjs';
import type {HotelProperty} from '@/data/multiPropertyData';

type Action='call'|'whatsapp';
function contactUrl(property:HotelProperty,action:Action){
 const number=normalizeWhatsApp(action==='call'?property.phone:property.whatsapp);
 if(!number)return '';
 return action==='call'?'tel:+'+number:buildWhatsAppUrl(number,'Hello '+property.shortName+', I would like to enquire about room availability.\nLocation: '+property.branchArea);
}

export default function FloatingConcierge(){
 const pathname=usePathname();
 const {activeProperties,isHydrated,cmsLoadFailed}=useCms();
 const [action,setAction]=useState<Action>('whatsapp');
 const [showTop,setShowTop]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const ready=isHydrated&&!cmsLoadFailed;
 const adminPage=pathname==='/admin'||pathname?.startsWith('/admin/');
 const available=ready?activeProperties:[];
 const eligible=available.filter(p=>!!contactUrl(p,action));

 useEffect(()=>{
  const handleScroll=()=>setShowTop(window.scrollY>400);
  handleScroll();window.addEventListener('scroll',handleScroll,{passive:true});
  return()=>window.removeEventListener('scroll',handleScroll);
 },[]);
 useEffect(()=>{dialog.current?.close();},[pathname]);
 useEffect(()=>{
  const listener=()=>{setAction('call');if(dialog.current&&!dialog.current.open)dialog.current.showModal();};
  window.addEventListener('riwaaz-select-contact',listener);
  return()=>window.removeEventListener('riwaaz-select-contact',listener);
 },[]);

 function openContact(next:Action){
  const query=new URLSearchParams(window.location.search);
  const selected=available.find(p=>pathname==='/properties/'+p.slug||pathname==='/properties/'+p.slug+'/')||
    (pathname==='/booking'?available.find(p=>p.id===query.get('property')||p.slug===query.get('property')):undefined);
  const valid=available.filter(p=>!!contactUrl(p,next));
  const direct=selected||(valid.length===1&&available.length===1?valid[0]:undefined);
  const url=direct?contactUrl(direct,next):'';
  if(url){if(next==='call')window.location.href=url;else window.open(url,'_blank','noopener,noreferrer');return;}
  setAction(next);if(dialog.current&&!dialog.current.open)dialog.current.showModal();
 }

 if(adminPage)return null;
 return <>
  <aside className="riwaaz-contact-float" aria-label="Quick contact">
   {showTop&&<button type="button" className="riwaaz-float-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}><ArrowUp size={19}/></button>}
   <button type="button" className="riwaaz-float-call" aria-label="Call hotel" onClick={()=>openContact('call')}><Phone size={22}/><span className="riwaaz-float-tooltip">Call hotel</span></button>
   <button type="button" className="riwaaz-float-wa" aria-label="Chat on WhatsApp" onClick={()=>openContact('whatsapp')}><svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.65 15.02L2 22l5.12-1.34A10 10 0 1 0 12 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.91.76.78-2.83-.19-.31A8.1 8.1 0 1 1 12 20.1Zm4.44-6.06c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.56.12-.17.25-.65.81-.79.98-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24-.74-.67-1.24-1.49-1.38-1.74-.14-.25-.02-.38.11-.5.11-.12.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.23.89 2.41 1.01 2.58.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.09.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29Z"/></svg><span className="riwaaz-float-tooltip">WhatsApp</span></button>
  </aside>
  <dialog ref={dialog} className="riwaaz-contact-dialog" aria-labelledby="riwaaz-contact-title" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close();}}>
   <div className="riwaaz-contact-panel">
    <header><div><small>HOTEL RIWAAZ INN</small><h2 id="riwaaz-contact-title">{action==='call'?'Call reception':'Chat on WhatsApp'}</h2></div><button type="button" aria-label="Close" onClick={()=>dialog.current?.close()}><X size={22}/></button></header>
    <p>Choose your hotel location.</p>
    {!isHydrated?<p role="status">Loading hotel contacts…</p>:cmsLoadFailed?<p role="alert">Hotel contact details could not load. Please refresh the page.</p>:!eligible.length?<p role="status">No contact number is currently configured for this action.</p>:eligible.map(p=><a key={p.id} className="riwaaz-contact-choice" href={contactUrl(p,action)} target={action==='whatsapp'?'_blank':undefined} rel={action==='whatsapp'?'noopener noreferrer':undefined} onClick={()=>dialog.current?.close()}>
     <span><strong>{p.shortName}</strong><small><MapPin size={13}/>{p.branchArea}</small></span>
     <span className={'riwaaz-contact-choice-icon '+(action==='whatsapp'?'wa':'call')}>{action==='whatsapp'?<MessageCircle size={20}/>:<Phone size={20}/>}</span>
    </a>)}
   </div>
  </dialog>
 </>;
}
