'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

// Existing concept / editorial assets have not been verified as photographs of
// the named property. Keep the records in CMS for review, but not in the public gallery.
const unverifiedSeedImages = new Set([
  '/images/properties/property-01-hero.jpg',
  '/images/properties/property-02-hero.jpg',
  '/images/properties/property-02-room.jpg',
  '/images/hero/riwaaz-luxury-room-hero.png',
  '/images/editorial/hero-reception-desktop.webp',
  '/images/editorial/about-hotel.webp',
]);
const categories = ['All', 'Exterior', 'Rooms', 'Interiors', 'Bathroom', 'Dining'] as const;
const order: Record<string, number> = { Exterior: 0, Rooms: 1, Interiors: 2, Dining: 3, Bathroom: 4 };

export default function GalleryGrid() {
  const { activeProperties, isHydrated, cmsLoadFailed } = useCms();
  const [selectedProp, setSelectedProp] = useState('all');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const groups = activeProperties.filter(p => selectedProp === 'all' || selectedProp === p.id).map(prop => ({
    property: prop,
    photos: prop.photos.filter(photo => !unverifiedSeedImages.has(photo.src) && (activeCategory === 'All' || photo.category === activeCategory))
      .map(photo => ({...photo, alt: prop.shortName + ' — ' + photo.caption, propertyLabel: prop.shortName, propertyId: prop.id}))
      .sort((a,b) => (order[a.category] ?? 9) - (order[b.category] ?? 9))
  }));
  const filteredItems = groups.flatMap(g => g.photos);
  const current = lightboxIndex === null ? undefined : filteredItems[lightboxIndex];
  const open = !!current;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const step = e.key === 'ArrowRight' ? 1 : -1;
        setLightboxIndex(prev => prev === null ? null : (prev + step + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filteredItems.length]);

  if (!isHydrated) return <p role="status">Loading hotel photos…</p>;
  if (cmsLoadFailed) return <p role="alert">Gallery could not load. Please refresh the page.</p>;

  return <div className="hotel-gallery">
    <div className="mp-property-tabs" aria-label="Filter by hotel">
      <button type="button" aria-pressed={selectedProp === 'all'} className={'mp-prop-tab ' + (selectedProp === 'all' ? 'active' : '')} onClick={()=>{setSelectedProp('all');setLightboxIndex(null);}}>All Properties</button>
      {activeProperties.map(prop => <button key={prop.id} type="button" aria-pressed={selectedProp === prop.id} className={'mp-prop-tab ' + (selectedProp === prop.id ? 'active' : '')} onClick={()=>{setSelectedProp(prop.id);setLightboxIndex(null);}}>{prop.branchArea}</button>)}
    </div>
    <div className="gallery-tabs" aria-label="Filter by photo category">
      {categories.map(cat => <button type="button" key={cat} aria-pressed={activeCategory === cat} className={'gallery-tab-btn ' + (activeCategory === cat ? 'active' : '')} onClick={()=>{setActiveCategory(cat);setLightboxIndex(null);}}>{cat}</button>)}
    </div>
    <p className="hotel-gallery-count" role="status">{filteredItems.length} photos</p>
    {groups.map(({property,photos}) => <section className="hotel-gallery-property" key={property.id} aria-label={property.shortName}>
      <div className="hotel-gallery-heading"><div><span>{property.branchArea}</span><h2>{property.shortName}</h2></div><Link href={'/booking?property='+encodeURIComponent(property.id)} className="mp-btn-outline">Enquire for this hotel</Link></div>
      {photos.length ? <div className="hotel-gallery-grid">
        {photos.map((item,i) => <figure className="hotel-gallery-card" key={property.id+':'+item.id}>
          <button type="button" className="hotel-gallery-image" aria-label={'View '+item.caption} onClick={e=>{previousFocus.current=e.currentTarget;setLightboxIndex(filteredItems.indexOf(item));}}>
            <img src={item.src} alt={item.alt} loading={i<3?'eager':'lazy'} decoding="async" />
            <span className="hotel-gallery-zoom"><Maximize2 size={16}/></span>
          </button>
          <figcaption><span>{item.category}</span><strong>{item.caption}</strong></figcaption>
        </figure>)}
      </div> : <div className="hotel-gallery-empty"><ImageIcon size={28}/><p>{activeCategory === 'All' ? 'Property photos will be added soon.' : 'No photos in this category yet.'}</p><Link href={'/booking?property='+encodeURIComponent(property.id)}>Contact the hotel for details</Link></div>}
    </section>)}
    {!groups.length && <p>No properties to display.</p>}
    {current && <div className="lightbox-backdrop hotel-gallery-modal" role="dialog" aria-modal="true" aria-label={current.caption} onClick={()=>setLightboxIndex(null)}>
      <div className="lightbox-content" onClick={e=>e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lightbox-close" aria-label="Close photo" onClick={()=>setLightboxIndex(null)}><X size={26}/></button>
        {filteredItems.length>1 && <button type="button" className="lightbox-nav prev" aria-label="Previous photo" onClick={()=>setLightboxIndex(i=>i===null?null:(i-1+filteredItems.length)%filteredItems.length)}><ChevronLeft size={26}/></button>}
        <div className="lightbox-image-wrap"><img src={current.src} alt={current.alt} className="lightbox-img"/><div className="lightbox-caption"><p>{current.propertyLabel} · {current.category} · {(lightboxIndex ?? 0)+1}/{filteredItems.length}</p><h3>{current.caption}</h3></div></div>
        {filteredItems.length>1 && <button type="button" className="lightbox-nav next" aria-label="Next photo" onClick={()=>setLightboxIndex(i=>i===null?null:(i+1)%filteredItems.length)}><ChevronRight size={26}/></button>}
      </div>
    </div>}
  </div>;
}
