'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

export default function MultiPropertyAmenitiesSection() {
  const { db } = useCms();
  const activeProps = db.properties.filter((p) => p.active);
  const [selectedId, setSelectedId] = useState<string>(activeProps[0]?.id ?? 'prop-01');

  const selected = activeProps.find((p) => p.id === selectedId) ?? activeProps[0];
  if (!selected) return null;

  return (
    <section className="section section-light">
      <div className="container">
        <div className="mp-filter-header">
          <div>
            <span className="eyebrow">PROPERTY-SPECIFIC FACILITIES</span>
            <h2>Amenities by Hotel Location</h2>
          </div>

          <div className="mp-property-tabs" role="tablist" aria-label="Select Hotel Property">
            {activeProps.map((prop) => (
              <button
                key={prop.id}
                type="button"
                role="tab"
                aria-selected={selected.id === prop.id}
                className={`mp-prop-tab ${selected.id === prop.id ? 'active' : ''}`}
                onClick={() => setSelectedId(prop.id)}
              >
                {prop.shortName.replace('Hotel Riwaaz Inn - ', '')} ({prop.branchArea})
              </button>
            ))}
          </div>
        </div>

        <div className="mp-amenities-cards-grid">
          {selected.amenities
            .filter((a) => a.enabled)
            .map((am) => (
              <div key={am.id} className="mp-amenity-box">
                <div className="mp-amenity-box-top">
                  <span className="mp-amenity-cat-tag">{am.category}</span>
                  <CheckCircle2 size={18} className="mp-gold-icon" />
                </div>
                <h3>{am.name}</h3>
                <p>{am.description}</p>
              </div>
            ))}
        </div>

        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href={`/properties/${selected.slug}`} className="mp-btn-navy">
            Explore {selected.shortName} <ArrowRight size={14} />
          </Link>
          <Link href={`/booking?property=${selected.id}`} className="mp-btn-gold">
            Book {selected.shortName.replace('Hotel Riwaaz Inn - ', '')}
          </Link>
        </div>
      </div>
    </section>
  );
}
