'use client';

import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

export default function GalleryGrid() {
  const { activeProperties } = useCms();
  const [selectedProp, setSelectedProp] = useState<'all' | string>('all');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPhotos = activeProperties.flatMap((prop) =>
    selectedProp === 'all' || selectedProp === prop.id
      ? prop.photos.map((ph) => ({
          ...ph,
          alt: `${prop.shortName} — ${ph.caption}`,
          propertyLabel: prop.shortName,
        }))
      : []
  );

  const categories = ['All', 'Exterior', 'Rooms', 'Interiors', 'Bathroom', 'Dining'];

  const filteredItems =
    activeCategory === 'All'
      ? allPhotos
      : allPhotos.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null || filteredItems.length === 0) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div>
      {/* Property Switcher */}
      <div className="mp-property-tabs" style={{ marginBottom: '18px' }}>
        <button
          type="button"
          onClick={() => {
            setSelectedProp('all');
            setLightboxIndex(null);
          }}
          className={`mp-prop-tab ${selectedProp === 'all' ? 'active' : ''}`}
        >
          All Properties
        </button>
        {activeProperties.map((prop) => (
          <button
            key={prop.id}
            type="button"
            onClick={() => {
              setSelectedProp(prop.id);
              setLightboxIndex(null);
            }}
            className={`mp-prop-tab ${selectedProp === prop.id ? 'active' : ''}`}
          >
            {prop.shortName}
          </button>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="gallery-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setLightboxIndex(null);
            }}
            className={`gallery-tab-btn ${activeCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="property-gallery">
        {filteredItems.map((item, index) => {
          const isWide = activeCategory === 'All' && index === 0;
          const isTall = activeCategory === 'All' && index === 3;
          return (
            <figure
              key={item.id}
              className={`property-photo ${isWide ? 'wide' : ''} ${
                isTall ? 'tall' : ''
              } cursor-pointer group`}
              onClick={() => setLightboxIndex(index)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading={index < 3 ? 'eager' : 'lazy'}
              />
              <div className="photo-overlay">
                <span className="photo-zoom-icon">
                  <Maximize2 size={18} />
                </span>
                <figcaption>
                  <span>
                    {item.propertyLabel} &bull; {item.category}
                  </span>
                  {item.caption}
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
            >
              <X size={24} />
            </button>

            <button
              className="lightbox-nav prev"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <div className="lightbox-image-wrap">
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                <p className="eyebrow">
                  {filteredItems[lightboxIndex].propertyLabel} &middot;{' '}
                  {filteredItems[lightboxIndex].category}
                </p>
                <h3>{filteredItems[lightboxIndex].caption}</h3>
              </div>
            </div>

            <button
              className="lightbox-nav next"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
