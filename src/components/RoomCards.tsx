'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BedDouble, ShieldCheck, ArrowRight, Eye, CheckCircle2, X } from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { HotelProperty, RoomCategoryItem } from '@/data/multiPropertyData';

export default function RoomCards() {
  const { activeProperties } = useCms();
  const [filterProp, setFilterProp] = useState<'all' | string>('all');
  const [quickViewRoom, setQuickViewRoom] = useState<
    (RoomCategoryItem & { property: HotelProperty }) | null
  >(null);

  const items = activeProperties.flatMap((prop) =>
    filterProp === 'all' || filterProp === prop.id
      ? prop.rooms.map((r) => ({ ...r, property: prop }))
      : []
  );

  return (
    <div>
      <div className="lh-filter-pills" style={{ marginBottom: '28px' }}>
        <button
          type="button"
          className={`lh-pill-tab ${filterProp === 'all' ? 'active' : ''}`}
          onClick={() => setFilterProp('all')}
        >
          All Hotels ({activeProperties.reduce((n, p) => n + p.rooms.length, 0)})
        </button>
        {activeProperties.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`lh-pill-tab ${filterProp === p.id ? 'active' : ''}`}
            onClick={() => setFilterProp(p.id)}
          >
            {p.shortName} ({p.rooms.length})
          </button>
        ))}
      </div>

      {!items.length && <p>No room cards are currently listed for this location. Contact reception for details.</p>}
      <div className="lh-rooms-grid">
        {items.map((room) => (
          <article key={room.id} className="lh-room-card">
            <div className="lh-room-media">
              <img
                src={room.image}
                alt={room.name}
                className="lh-room-img"
                loading="lazy"
              />
              <span className="lh-room-code-tag">{room.property.code}</span>
              <span className="lh-room-avail-tag">
                <ShieldCheck size={12} />
                Enquire for Availability
              </span>
              <button
                type="button"
                className="lh-room-quickview-btn"
                onClick={() => setQuickViewRoom(room)}
              >
                <Eye size={13} />
                <span>Quick View</span>
              </button>
            </div>

            <div className="lh-room-body">
              <div className="lh-room-meta-row">
                <span className="lh-room-branch">{room.property.shortName}</span>
                <span className="lh-room-spec">
                  <BedDouble size={13} />
                  {room.capacity} &middot; {room.areaSqFt} sq.ft
                </span>
              </div>

              <h3 className="lh-room-title">{room.name}</h3>
              <p className="lh-room-desc">{room.tagline}</p>

              <div className="lh-room-pills">
                {room.features.slice(0, 4).map((f, i) => (
                  <span key={i} className="lh-feature-pill">
                    {f}
                  </span>
                ))}
              </div>

              <div className="lh-room-footer">
                <div className="lh-room-price">
                  <del>₹{room.basePrice.toLocaleString('en-IN')}</del>
                  <strong>₹{room.offerPrice.toLocaleString('en-IN')}</strong>
                  <small>/night</small>
                </div>

                <Link
                  href={`/booking?property=${room.propertyId}&room=${room.id}`}
                  className="lh-btn-gold lh-room-book-btn"
                >
                  <span>Select Room</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {quickViewRoom && (
        <div
          className="mp-modal-backdrop"
          onClick={() => setQuickViewRoom(null)}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewRoom.name}
        >
          <div className="mp-room-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mp-modal-close"
              onClick={() => setQuickViewRoom(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="mp-room-modal-media">
              <img src={quickViewRoom.image} alt={quickViewRoom.name} />
              <span
                className="mp-prop-code-badge"
                style={{ position: 'absolute', top: 14, left: 14 }}
              >
                {quickViewRoom.property.code}
              </span>
            </div>

            <div className="mp-room-modal-body">
              <span className="mp-room-branch-chip">
                {quickViewRoom.property.shortName} &middot; {quickViewRoom.property.branchArea}
              </span>
              <h3>{quickViewRoom.name}</h3>
              <p className="mp-modal-tagline">{quickViewRoom.tagline}</p>

              <div className="mp-modal-specs">
                <div>
                  <span>Bed Type</span>
                  <strong>{quickViewRoom.bedType}</strong>
                </div>
                <div>
                  <span>Room Area</span>
                  <strong>{quickViewRoom.areaSqFt} sq.ft</strong>
                </div>
                <div>
                  <span>Occupancy</span>
                  <strong>{quickViewRoom.capacity}</strong>
                </div>
                <div>
                  <span>Availability</span>
                  <strong style={{ color: '#15803d' }}>
                    Confirm with Reception
                  </strong>
                </div>
              </div>

              <div className="mp-modal-features">
                {quickViewRoom.features.map((feat, idx) => (
                  <span key={idx} className="lh-feature-pill">
                    <CheckCircle2 size={12} color="#b7862e" />
                    {feat}
                  </span>
                ))}
              </div>

              <div className="mp-modal-footer">
                <div className="mp-modal-price">
                  <del>₹{quickViewRoom.basePrice.toLocaleString('en-IN')}</del>
                  <strong>₹{quickViewRoom.offerPrice.toLocaleString('en-IN')}</strong>
                  <span>/ night + taxes</span>
                </div>

                <div className="mp-modal-ctas">
                  <Link
                    href={`/booking?property=${quickViewRoom.propertyId}&room=${quickViewRoom.id}`}
                    className="lh-btn-gold"
                    onClick={() => setQuickViewRoom(null)}
                  >
                    <span>Book This Room</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={`/properties/${quickViewRoom.property.slug}`}
                    className="lh-btn-navy"
                    onClick={() => setQuickViewRoom(null)}
                  >
                    <span>Hotel Page</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
