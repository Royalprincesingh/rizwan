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
const categoryLabel = (category: string) => category === 'Interiors' ? 'Reception & interiors' : category;
function batches<T>(items: T[], size: number): T[][] {
  return Array.from({length: Math.ceil(items.length / size)}, (_, i) => items.slice(i * size, (i+1) * size));
}

export default function GalleryGrid() {
  const { activeProperties, isHydrated, cmsLoadFailed } = useCms();
  const [selectedProp, setSelectedProp] = useState('all');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const visibleProperties = activeProperties.filter(p => selectedProp === 'all' || selectedProp === p.id);
  const archive = visibleProperties.flatMap(p => p.photos.filter(photo => !unverifiedSeedImages.has(photo.src)));
  const groups = visibleProperties.map(prop => ({
    property: prop,
    photos: prop.photos.filter(photo => !unverifiedSeedImages.has(photo.src) && (activeCategory === 'All' || photo.category === activeCategory))
      .map(photo => ({...photo, alt: prop.shortName + ' — ' + photo.caption, propertyLabel: prop.shortName, propertyId: prop.id}))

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

  if (!isHydrated) return <div className="riwaaz-archive-skeleton" role="status" aria-label="Loading hotel photos">{[1,2,3].map(n=><span key={n}/>)}</div>;
  if (cmsLoadFailed) return <p role="alert">Gallery could not load. Please refresh the page.</p>;

  return <div className="hotel-gallery riwaaz-archive">
    <div className="riwaaz-archive-toolbar">
      <div className="riwaaz-archive-filter" aria-label="Filter by hotel">
        <span className="riwaaz-archive-label">LOCATION</span>
        <button type="button" aria-pressed={selectedProp === 'all'} onClick={()=>{setSelectedProp('all');setLightboxIndex(null);}}>All hotels</button>
        {activeProperties.map(prop => <button key={prop.id} type="button" aria-pressed={selectedProp === prop.id} onClick={()=>{setSelectedProp(prop.id);setLightboxIndex(null);}}>{prop.branchArea}</button>)}
      </div>
      <div className="riwaaz-archive-filter" aria-label="Filter by photo category">
        <span className="riwaaz-archive-label">VIEW ARCHIVE</span>
        {categories.map(cat => <button type="button" key={cat} aria-pressed={activeCategory === cat} onClick={()=>{setActiveCategory(cat);setLightboxIndex(null);}}>{cat === 'All' ? 'All frames' : categoryLabel(cat)} <sup>{cat === 'All' ? archive.length : archive.filter(p=>p.category===cat).length}</sup></button>)}
      </div>
    </div>
    <p className="riwaaz-archive-count" role="status">{filteredItems.length} {filteredItems.length===1?'frame':'frames'} · {groups.length} {groups.length===1?'hotel':'hotels'}</p>
    {groups.map(({property,photos}, propertyIndex) => <section className="riwaaz-archive-property" key={property.id} aria-label={property.shortName}>
      <div className="riwaaz-archive-heading"><div><span>THE COLLECTION / {String(propertyIndex+1).padStart(2,'0')}</span><h2>{property.shortName}</h2><p>{property.branchArea}</p></div><Link href={'/booking?property='+encodeURIComponent(property.id)} className="riwaaz-archive-link">Enquire for this hotel <span aria-hidden="true">↗</span></Link></div>
      {photos.length ? <div className="riwaaz-archive-groups">
        {batches(photos,4).map((batch,batchIndex)=><div key={batch[0].id} className={'riwaaz-archive-grid count-'+batch.length+(batchIndex%2?' mirrored':'')}>
          {batch.map((item,i) => {const index=filteredItems.indexOf(item);return <figure className="riwaaz-archive-frame" key={property.id+':'+item.id}>
            <button type="button" className="riwaaz-archive-image" aria-label={'View '+item.caption} onClick={e=>{previousFocus.current=e.currentTarget;setLightboxIndex(index);}}>
              <img src={item.src} alt={item.alt} loading={batchIndex===0&&i<2?'eager':'lazy'} decoding="async" />
              <span className="riwaaz-archive-number">{String(index+1).padStart(2,'0')} <i aria-hidden="true"/></span>
              <span className="riwaaz-archive-expand"><Maximize2 size={18}/></span>
              <span className="riwaaz-archive-overlay"><span>{categoryLabel(item.category)}</span><strong>{item.caption}</strong></span>
            </button>
          </figure>})}
        </div>)}
      </div> : <div className="riwaaz-archive-empty"><ImageIcon size={28}/><p>{activeCategory === 'All' ? 'Property photos will be added soon.' : 'No photos in this category yet.'}</p><Link href={'/booking?property='+encodeURIComponent(property.id)}>Contact the hotel for details</Link></div>}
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
