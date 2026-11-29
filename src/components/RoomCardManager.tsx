'use client';
import {useState} from 'react';
import type {FormEvent} from 'react';
import type {HotelProperty,RoomCategoryItem} from '@/data/multiPropertyData';
import {useCms} from '@/context/CmsContext';
import AdminImageUpload from './AdminImageUpload';

const fresh=(propertyId:string):RoomCategoryItem=>({id:'',propertyId,name:'',tagline:'',bedType:'',areaSqFt:0,capacity:'',maxAdults:2,basePrice:0,offerPrice:0,totalInventory:1,availableCount:1,image:'',badge:'',features:[],blockedDates:[],published:true});
export default function RoomCardManager({property}:{property:HotelProperty}){
 const {db,saveDatabase}=useCms();
 const [draft,setDraft]=useState<RoomCategoryItem>(()=>fresh(property.id));
 const [features,setFeatures]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[status,setStatus]=useState('');
 const update=<K extends keyof RoomCategoryItem,>(key:K,value:RoomCategoryItem[K])=>setDraft(prev=>({...prev,[key]:value}));
 function select(room?:RoomCategoryItem){setDraft(room?structuredClone(room):fresh(property.id));setFeatures(room?.features.join(', ')||'');setError('');setStatus('');}
 async function persist(change:(p:HotelProperty)=>void){
  setBusy(true);setError('');setStatus('');
  try{const next=structuredClone(db);const p=next.properties.find(x=>x.id===property.id);if(!p)throw Error('Hotel not found');change(p);const visible=p.rooms.filter(r=>r.published!==false);p.startingPrice=visible.length?Math.min(...visible.map(r=>r.offerPrice)):0;await saveDatabase(next);return true;}
  catch(e){setError(e instanceof Error?e.message:'Save failed');return false;}finally{setBusy(false);}
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');
  if(!draft.name.trim()||!draft.image||!draft.tagline.trim()||!draft.bedType.trim()||!draft.capacity.trim()){setError('Enter room title, description, bed type, capacity and upload a photo.');return;}
  if(![draft.maxAdults,draft.totalInventory,draft.availableCount].every(Number.isInteger)||draft.maxAdults<1||draft.totalInventory<0||draft.availableCount<0||draft.availableCount>draft.totalInventory||!Number.isFinite(draft.areaSqFt)||draft.areaSqFt<0||!Number.isFinite(draft.basePrice)||!Number.isFinite(draft.offerPrice)||draft.offerPrice<=0||draft.basePrice<draft.offerPrice){setError('Check tariff, room size, guest capacity and inventory. Original price must be at least the offer price.');return;}
  const room={...draft,id:draft.id||'rm-'+Date.now()+'-'+Math.random().toString(36).slice(2,10),name:draft.name.trim(),tagline:draft.tagline.trim(),features:features.split(',').map(s=>s.trim()).filter(Boolean).slice(0,30)};
  const saved=await persist(p=>{const index=p.rooms.findIndex(r=>r.id===room.id);if(index<0)p.rooms.unshift(room);else p.rooms[index]=room;});
  if(saved){select();setStatus('Room card saved.');}
 }
 async function remove(room:RoomCategoryItem){
  if(db.bookings.some(b=>b.roomId===room.id&&b.propertyId===property.id)){setError('This room has booking history. Hide it instead of deleting.');return;}
  if(!window.confirm('Delete '+room.name+' from this hotel?'))return;
  if(await persist(p=>{p.rooms=p.rooms.filter(r=>r.id!==room.id);})){if(draft.id===room.id)select();setStatus('Room card deleted.');}
 }
 return <div className="mp-admin-panel-card"><h2>Room Cards — {property.shortName}</h2><p>Manage the public cards, tariffs and room photos for this hotel. Hidden cards do not appear in room lists or booking enquiries.</p>
  {error&&<p role="alert" className="admin-upload-error">{error}</p>}{status&&<p role="status" className="admin-upload-success">{status}</p>}
  <form className="mp-admin-add-card" onSubmit={submit}><h3>{draft.id?'Edit room card':'Add new room card'}</h3>
   <fieldset disabled={busy} style={{border:0,padding:0,margin:0,minWidth:0}}>
   <div className="admin-room-edit-photo">{draft.image?<img src={draft.image} alt={draft.name||'Room preview'}/>:<div>Upload the actual room photo</div>}<AdminImageUpload label="Choose room photo" onUploaded={urls=>{update('image',urls[0]);}}/></div>
   <div className="mp-admin-form-grid">
    <label className="full"><span>Room title *</span><input required maxLength={120} value={draft.name} onChange={e=>update('name',e.target.value)}/></label>
    <label className="full"><span>Description *</span><textarea required rows={3} maxLength={600} value={draft.tagline} onChange={e=>update('tagline',e.target.value)}/></label>
    <label><span>Bed type *</span><input required value={draft.bedType} onChange={e=>update('bedType',e.target.value)}/></label>
    <label><span>Guest capacity label *</span><input required value={draft.capacity} onChange={e=>update('capacity',e.target.value)} placeholder="2 adults + 1 child"/></label>
    <label><span>Maximum adults</span><input required type="number" min={1} step={1} value={draft.maxAdults} onChange={e=>update('maxAdults',Number(e.target.value))}/></label>
    <label><span>Room area (sq.ft)</span><input required type="number" min={0} value={draft.areaSqFt} onChange={e=>update('areaSqFt',Number(e.target.value))}/></label>
    <label><span>Original price (₹)</span><input required type="number" min={1} value={draft.basePrice} onChange={e=>update('basePrice',Number(e.target.value))}/></label>
    <label><span>Offer price (₹ / night)</span><input required type="number" min={1} value={draft.offerPrice} onChange={e=>update('offerPrice',Number(e.target.value))}/></label>
    <label><span>Total rooms</span><input required type="number" min={0} step={1} value={draft.totalInventory} onChange={e=>update('totalInventory',Number(e.target.value))}/></label>
    <label><span>Available rooms</span><input required type="number" min={0} max={draft.totalInventory} step={1} value={draft.availableCount} onChange={e=>update('availableCount',Number(e.target.value))}/></label>
    <label className="full"><span>Features (comma separated)</span><input value={features} onChange={e=>setFeatures(e.target.value)} placeholder="AC, Wi-Fi, LED TV"/></label>
    <label><span>Optional badge</span><input value={draft.badge||''} onChange={e=>update('badge',e.target.value)}/></label>
    <label><span>Website visibility</span><select value={draft.published===false?'hidden':'published'} onChange={e=>update('published',e.target.value==='published')}><option value="published">Published</option><option value="hidden">Hidden</option></select></label>
   </div><div className="admin-card-actions"><button type="submit" className="mp-btn-gold">{busy?'Saving…':draft.id?'Save changes':'Add room card'}</button>{draft.id&&<button type="button" className="mp-btn-outline" onClick={()=>select()}>Cancel edit</button>}</div></fieldset>
  </form>
  <h3>Existing room cards ({property.rooms.length})</h3><div className="admin-media-grid">{property.rooms.map(room=><article key={room.id} className="admin-media-card"><img src={room.image} alt={room.name}/><strong>{room.name}</strong><small>₹{room.offerPrice.toLocaleString('en-IN')} / night · {room.published===false?'Hidden':'Published'}</small><p>{room.tagline}</p><div className="admin-card-actions"><button type="button" disabled={busy} className="mp-btn-outline" onClick={()=>{select(room);window.scrollTo({top:0,behavior:'smooth'});}}>Edit</button><button type="button" disabled={busy} className="mp-btn-outline" onClick={async()=>{if(await persist(p=>{const r=p.rooms.find(x=>x.id===room.id);if(r)r.published=r.published===false;})){if(draft.id===room.id)select();setStatus('Visibility updated.');}}}>{room.published===false?'Publish':'Hide'}</button><button type="button" disabled={busy} className="mp-btn-danger-sm" onClick={()=>void remove(room)}>Delete</button></div></article>)}</div>
  {!property.rooms.length&&<p>No room cards. Add your first room above.</p>}
 </div>;
}
