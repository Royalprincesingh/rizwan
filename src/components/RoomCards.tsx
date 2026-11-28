import Link from 'next/link';
import { AirVent, Tv, Wifi, Bath, ShieldCheck, ArrowRight, BedDouble } from 'lucide-react';

const rooms = [
  {
    id: 'deluxe-double',
    title: 'Deluxe Double Room',
    tagline: 'Warm wood-finish comfort with clean white linens',
    image: '/images/hotel/property-07.webp',
    badge: 'Most Popular',
    capacity: '2 Adults · 1 Child',
    features: ['Air Conditioned', 'Free High-speed Wi-Fi', 'Attached Bathroom', 'Smart TV', '24/7 Power Backup'],
    note: 'Real photograph from property listing'
  },
  {
    id: 'executive-comfort',
    title: 'Executive King Room',
    tagline: 'Spacious layout with peaceful ambiance',
    image: '/images/hotel/property-03.webp',
    badge: 'Executive',
    capacity: '2 - 3 Adults',
    features: ['King Size Bed', 'Air Conditioned', 'Modern Tile Bathroom', 'Work Desk / Seating', 'Daily Housekeeping'],
    note: 'Real photograph from property listing'
  },
  {
    id: 'classic-stay',
    title: 'Classic Guest Room',
    tagline: 'Practical comforts for business travelers and tourists',
    image: '/images/hotel/property-08.webp',
    badge: 'Value Choice',
    capacity: '1 - 2 Guests',
    features: ['Air Conditioned', 'Television', 'Power Backup', 'Pure Drinking Water', 'Room Service'],
    note: 'Real photograph from property listing'
  }
];

export default function RoomCards() {
  return (
    <div className="room-cards-grid">
      {rooms.map((room) => (
        <article key={room.id} className="room-card group">
          <div className="room-card-image-wrap">
            <img
              src={room.image}
              alt={room.title}
              className="room-card-img"
              loading="lazy"
            />
            <span className="room-badge">{room.badge}</span>
            <span className="room-verified-tag">
              <ShieldCheck size={13} />
              Verified Photo
            </span>
          </div>

          <div className="room-card-body">
            <div className="room-card-meta">
              <span className="room-capacity">
                <BedDouble size={14} />
                {room.capacity}
              </span>
              <span className="room-rate">Tariff on Enquiry</span>
            </div>

            <h3 className="room-title">{room.title}</h3>
            <p className="room-desc">{room.tagline}</p>

            <div className="room-amenities-pills">
              {room.features.slice(0, 4).map((f, i) => (
                <span key={i} className="amenity-pill">
                  {i === 0 && <AirVent size={12} />}
                  {i === 1 && <Wifi size={12} />}
                  {i === 2 && <Bath size={12} />}
                  {i === 3 && <Tv size={12} />}
                  {f}
                </span>
              ))}
            </div>

            <div className="room-card-footer">
              <Link
                href={`/booking?preference=${encodeURIComponent(room.title)}`}
                className="button gold room-btn"
              >
                <span>Enquire Room</span>
                <ArrowRight size={14} />
              </Link>
              <Link href="/rooms" className="room-details-link">
                Details →
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
