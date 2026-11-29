import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';

export default function CTA() {
  return (
    <section className="lh-subpage-cta-band">
      <div className="lh-container">
        <div className="lh-closing-pedestal-wrap" style={{ marginTop: 0 }}>
          <div className="lh-closing-card">
            <div className="lh-closing-text">
              <span className="lh-eyebrow is-gold">YOUR LUCKNOW STAY AWAITS</span>
              <h3>Two Premier Addresses. One Timeless Riwaaz.</h3>
              <p>
                Reserve directly across Sitapur Road (Location 01) &amp; Gomti Nagar (Location 02)
                for verified room availability, instant confirmation, and best-rate assurance.
              </p>
            </div>

            <div className="lh-closing-btns">
              <Link href="/booking?mode=compare" className="lh-btn-gold lh-btn-lg">
                <CalendarDays size={16} />
                <span>Compare &amp; Book Stay</span>
                <ArrowRight size={15} />
              </Link>
              <Link href="/properties" className="lh-btn-outline-gold lh-btn-lg">
                <span>View Both Hotels</span>
              </Link>
            </div>
          </div>
          <div className="lh-closing-gold-base" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
