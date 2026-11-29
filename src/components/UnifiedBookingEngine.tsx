'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { addDays, indiaToday, normalizeWhatsApp, propertyEnquiryUrl } from '@/lib/whatsappBooking.mjs';

export default function UnifiedBookingEngine() {
  const { activeProperties, isHydrated, cmsLoadFailed } = useCms();
  const [today, setToday] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [promo, setPromo] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const current = indiaToday();
    const params = new URLSearchParams(window.location.search);
    const validDate = (v: string | null): v is string => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v;
    const ci = params.get('checkin'), co = params.get('checkout');
    const start = validDate(ci) && ci >= current ? ci : current;
    setToday(current); setCheckin(start);
    setCheckout(validDate(co) && co > start ? co : addDays(start,1));
    const count = (key: string, fallback: number, min: number, max: number) => {
      const raw = params.get(key), n = raw === null ? fallback : Number(raw);
      return Number.isInteger(n) ? Math.min(max, Math.max(min,n)) : fallback;
    };
    setAdults(count('adults',2,1,30)); setChildren(count('children',0,0,20)); setRooms(count('rooms',1,1,10));
    setPropertyId(params.get('property') || ''); setRoomId(params.get('room') || '');
    setPromo((params.get('promo') || '').slice(0,40));
  }, []);

  const property = activeProperties.find(p => p.id === propertyId || p.slug === propertyId);
  const room = property?.rooms.find(r => r.id === roomId);
  const whatsapp = normalizeWhatsApp(property?.whatsapp || '');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError('');
    if (!isHydrated || cmsLoadFailed || !property || !whatsapp) { setError('Please choose a hotel with a configured WhatsApp number.'); return; }
    if (!name.trim() || !normalizeWhatsApp(phone)) { setError('Please enter your full name and a valid mobile number.'); return; }
    if (!checkin || !checkout || checkin < indiaToday() || checkout <= checkin) { setError('Choose a valid check-in and later check-out date.'); return; }
    if (![adults,children,rooms].every(Number.isInteger) || adults<1 || adults>30 || children<0 || children>20 || rooms<1 || rooms>10) { setError('Please enter valid guest and room counts.'); return; }
    if (room && (adults > room.maxAdults*rooms || rooms > room.totalInventory)) { setError('Please choose enough rooms for the adults or select another room category.'); return; }
    // This is an enquiry only: no reservation, payment or inventory mutation.
    window.location.href = propertyEnquiryUrl(property,{name,phone,checkin,checkout,roomName:room?.name,adults,children,rooms,promo,notes});
  }
  if (!isHydrated || !today) return <p role="status">Loading hotel locations…</p>;
  if (cmsLoadFailed) return <p role="alert">Unable to load current hotel details. Please refresh the page and try again.</p>;
  return (
    <form className="wa-booking" onSubmit={handleSubmit}>
      <fieldset className="wa-booking-section">
        <legend>1. Choose your hotel location</legend>
        <p>Select the hotel you want to contact directly on WhatsApp.</p>
        <div className="wa-hotel-grid">
          {activeProperties.map(p => (
            <label key={p.id} className={'wa-hotel-card'+(property?.id===p.id?' selected':'')}>
              <input type="radio" name="hotel" required value={p.id} checked={property?.id===p.id} onChange={()=>{setPropertyId(p.id);setRoomId('');setError('');}} />
              <img src={p.heroImage} alt={p.shortName} />
              <div className="wa-hotel-info"><strong>{p.shortName}</strong><span><MapPin size={15}/>{p.branchArea}</span><small>{p.address}</small>
              {!normalizeWhatsApp(p.whatsapp) && <small>WhatsApp currently unavailable</small>}</div>
            </label>
          ))}
        </div>
        {!activeProperties.length && <p role="status">No hotel locations are currently available.</p>}
      </fieldset>
      <fieldset className="wa-booking-section">
        <legend>2. Your stay details</legend>
        <div className="wa-form-grid">
          <label>Check-in date *<input required type="date" min={today} value={checkin} onChange={e=>{const v=e.target.value;setCheckin(v);if(v&&checkout<=v)setCheckout(addDays(v,1));}}/></label>
          <label>Check-out date *<input required type="date" min={checkin?addDays(checkin,1):today} value={checkout} onChange={e=>setCheckout(e.target.value)}/></label>
          <label className="wa-full">Room category<select disabled={!property} value={room?.id||''} onChange={e=>setRoomId(e.target.value)}>
            <option value="">Any available room</option>{property?.rooms.map(r=><option key={r.id} value={r.id}>{r.name} — up to {r.maxAdults} adults</option>)}
          </select></label>
          <label>Adults *<input required type="number" min={1} max={30} step={1} value={adults} onChange={e=>setAdults(Number(e.target.value))}/></label>
          <label>Children<input required type="number" min={0} max={20} step={1} value={children} onChange={e=>setChildren(Number(e.target.value))}/></label>
          <label>Number of rooms *<input required type="number" min={1} max={10} step={1} value={rooms} onChange={e=>setRooms(Number(e.target.value))}/></label>
          <label>Offer code (optional)<input value={promo} maxLength={40} onChange={e=>setPromo(e.target.value)}/></label>
        </div>
      </fieldset>
      <fieldset className="wa-booking-section">
        <legend>3. Guest information</legend>
        <div className="wa-form-grid">
          <label>Full name *<input required autoComplete="name" value={name} maxLength={100} onChange={e=>setName(e.target.value)} placeholder="Your full name"/></label>
          <label>Mobile number *<input required type="tel" autoComplete="tel" value={phone} maxLength={25} onChange={e=>setPhone(e.target.value)} placeholder="+91 mobile number"/></label>
          <label className="wa-full">Special requests (optional)<textarea rows={3} value={notes} maxLength={500} onChange={e=>setNotes(e.target.value)} placeholder="Any special requirements"/></label>
        </div>
      </fieldset>
      <div className="wa-booking-action">
        {property && <p><CheckCircle2 size={18}/> Selected: <strong>{property.shortName}</strong> — {property.branchArea}</p>}
        {property && !whatsapp && <p role="alert">This hotel has no valid WhatsApp number. Please contact reception directly.</p>}
        {error && <p role="alert" className="wa-error">{error}</p>}
        <button type="submit" disabled={!property||!whatsapp} className="wa-submit"><MessageCircle size={21}/> Book via WhatsApp</button>
        <small>WhatsApp opens with your enquiry prefilled. Press Send in WhatsApp. Reception will confirm availability and the final tariff. No payment or reservation is made here.</small>
      </div>
    </form>
  );
}
