'use client';

import { useState, useEffect } from 'react';
import { propertyGallery } from '@/data/gallery';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Rooms', 'Exterior', 'Interiors', 'Bathroom'];

  const filteredItems =
    activeCategory === 'All'
      ? propertyGallery
      : propertyGallery.filter((item) => item.category === activeCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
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
      {/* Category Filter Pills */}
      <div className="gallery-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setLightboxIndex(null);
            }}
            className={`gallery-tab-btn ${
              activeCategory === cat ? 'active' : ''
            }`}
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
              key={item.src}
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
                  <span>{item.category}</span>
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
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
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
                  (lightboxIndex - 1 + filteredItems.length) %
                    filteredItems.length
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
                  {filteredItems[lightboxIndex].category} · Photo{' '}
                  {lightboxIndex + 1} of {filteredItems.length}
                </p>
                <h3>{filteredItems[lightboxIndex].caption}</h3>
                <p>{filteredItems[lightboxIndex].alt}</p>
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
