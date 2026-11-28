import Link from 'next/link';
import { Navigation, CalendarDays, Phone, MessageCircle } from 'lucide-react';
import { hotel } from '@/data/hotel';

export default function MobileBar() {
  const tel = hotel.phone.replace(/\s/g, '');
  const whatsappUrl = `https://wa.me/918765000122?text=Hello%20Hotel%20Riwaaz%20Inn,%20I%20would%20like%20to%20enquire%20about%20room%20availability.`;

  return (
    <aside className="mobile-bar four" aria-label="Quick mobile actions">
      <a href={`tel:${tel}`} aria-label="Call front desk">
        <Phone size={18} />
        <span>Call</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp enquiry"
      >
        <MessageCircle size={18} />
        <span>WhatsApp</span>
      </a>

      <a
        href={hotel.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Google Maps directions"
      >
        <Navigation size={18} />
        <span>Directions</span>
      </a>

      <Link href="/booking" aria-label="Book a room">
        <CalendarDays size={18} />
        <span>Book Now</span>
      </Link>
    </aside>
  );
}
