import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import { hotel } from '@/data/hotel';
import {
  MapPin,
  Camera,
  Navigation,
  Phone,
  Mail,
  Clock,
  Compass,
  Car,
  ExternalLink,
  ShieldCheck,
  MessageCircle,
  Building,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us & Location Map | Hotel Riwaaz Inn, Lucknow',
  description:
    'Verified contact numbers, exact location map, and transit directions for Hotel Riwaaz Inn, Sitapur Road (opposite BM Hospital), Kamlabad, Mubarakpur, Lucknow. 24/7 reception support.',
};

const transitTips = [
  {
    title: 'From Charbagh Railway Station',
    distance: 'approx. 12 km · 28–35 mins via cab or auto',
    route: 'Follow Sitapur Road northwards towards Kamlabad/Mubarakpur. The hotel is located directly on the main road opposite BM Hospital.',
  },
  {
    title: 'From Chaudhary Charan Singh Airport (LKO)',
    distance: 'approx. 25 km · 45–55 mins via Shaheed Path & Ring Road',
    route: 'Take Shaheed Path towards Sitapur Highway corridor. Exit smoothly onto Sitapur Road; property is prominent opposite BM Hospital.',
  },
  {
    title: 'From Engineering College Chauraha',
    distance: 'approx. 3.5 km · 7–10 mins drive',
    route: 'Head straight north along Sitapur Road towards Kamlabad. Property signage is clearly visible on the right.',
  },
  {
    title: 'From Old Lucknow Heritage Quarter (Imambaras)',
    distance: 'approx. 8.5 km · 18–22 mins drive',
    route: 'Direct connectivity via Sitapur Road to Hussainabad, Rumi Darwaza, and Bara Imambara monuments.',
  },
];

export default function ContactPage() {
  const tel = hotel.phone.replace(/\s/g, '');
  const tel2 = hotel.secondaryPhone.replace(/\s/g, '');

  return (
    <>
      <PageHero
        eyebrow="CONTACT CHANNELS & GPS LOCATION"
        title="Find Your Way to Hotel Riwaaz Inn"
        copy="Verified contact channels, exact driving directions, and local transit guidance to our Sitapur Road hotel, situated directly opposite BM Hospital."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell contact-grid">
          {/* Left Column: Verified Direct Contact Cards */}
          <div>
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>VERIFIED DIRECT CONTACT</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)', margin: '14px 0 24px' }}>
              We Are Available 24/7
            </h2>
            <p style={{ color: 'var(--ref-muted-text)', fontSize: '15px', lineHeight: '1.7', marginBottom: '28px' }}>
              Have questions regarding tonight&apos;s room availability, driving directions, or group reservations? Connect directly with our front desk.
            </p>

            <div className="contact-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Telephone */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '22px 24px',
                  borderRadius: '16px',
                  border: '1px solid var(--ref-border-gold)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--ref-deep-navy)',
                    color: 'var(--ref-royal-gold)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)', fontSize: '16px', display: 'block', marginBottom: '4px' }}>
                    Front Desk Direct Phone
                  </b>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6' }}>
                    <a href={`tel:${tel}`} style={{ fontWeight: 700, color: 'var(--ref-dark-gold)', textDecoration: 'none' }}>
                      {hotel.phone}
                    </a>
                    {' · '}
                    <a href={`tel:${tel2}`} style={{ color: 'var(--ref-muted-text)', textDecoration: 'none' }}>
                      {hotel.secondaryPhone}
                    </a>
                  </p>
                  <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 600, display: 'inline-block', marginTop: '4px' }}>
                    ● 24/7 Live Reception Lines Open
                  </span>
                </div>
              </div>

              {/* WhatsApp Action */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '22px 24px',
                  borderRadius: '16px',
                  border: '1px solid var(--ref-border-gold)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: '#25D366',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MessageCircle size={22} />
                </div>
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)', fontSize: '16px', display: 'block', marginBottom: '4px' }}>
                    WhatsApp Instant Reservation
                  </b>
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ref-muted-text)', lineHeight: '1.5' }}>
                    Send us your check-in dates and guest count for immediate room photos and current tariffs.
                  </p>
                  <a
                    href="https://wa.me/918765000122?text=Hello%20Hotel%20Riwaaz%20Inn,%20I%20would%20like%20to%20enquire%20about%20room%20availability."
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#16a34a',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      marginTop: '6px',
                      textDecoration: 'none',
                    }}
                  >
                    <span>Chat on WhatsApp</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Verified Address */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '22px 24px',
                  borderRadius: '16px',
                  border: '1px solid var(--ref-border-gold)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--ref-deep-navy)',
                    color: 'var(--ref-royal-gold)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)', fontSize: '16px', display: 'block', marginBottom: '4px' }}>
                    Verified Hotel Address
                  </b>
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ref-muted-text)', lineHeight: '1.6' }}>
                    {hotel.address}
                  </p>
                  <span style={{ fontSize: '12px', color: 'var(--ref-dark-gold)', fontWeight: 600, display: 'block', marginTop: '4px' }}>
                    Landmark: Directly opposite BM Hospital
                  </span>
                </div>
              </div>

              {/* Email & Instagram */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '22px 24px',
                  borderRadius: '16px',
                  border: '1px solid var(--ref-border-gold)',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(7, 19, 31, 0.03)',
                }}
              >
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)', fontSize: '14px', display: 'block', marginBottom: '2px' }}>
                    Email
                  </b>
                  <a href={`mailto:${hotel.email}`} style={{ fontSize: '13px', color: 'var(--ref-dark-gold)', textDecoration: 'none' }}>
                    {hotel.email}
                  </a>
                </div>
                <div>
                  <b style={{ color: 'var(--ref-deep-navy)', fontSize: '14px', display: 'block', marginBottom: '2px' }}>
                    Instagram
                  </b>
                  <a href={hotel.instagram} target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: 'var(--ref-dark-gold)', textDecoration: 'none' }}>
                    @hotelriwaaz.inn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps & GPS Navigation */}
          <div>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                border: '1.5px solid var(--ref-border-gold)',
                padding: '14px',
                boxShadow: '0 10px 30px rgba(7, 19, 31, 0.06)',
                overflow: 'hidden',
              }}
            >
              <iframe
                title="Hotel Riwaaz Inn, Sitapur Road Lucknow Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.772583802347!2d80.9259235!3d26.9481507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957004f144365%3A0x6ffc30a84e3194a8!2sHotel%20Riwaaz%20Inn!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="380"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div style={{ padding: '20px 14px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ref-deep-navy)', margin: '0 0 2px' }}>
                    Hotel Riwaaz Inn, Lucknow
                  </h4>
                  <p style={{ fontSize: '12.5px', color: 'var(--ref-muted-text)', margin: 0 }}>
                    GPS: 26.94815° N, 80.92849° E · Opposite BM Hospital
                  </p>
                </div>

                <a
                  href={hotel.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary"
                  style={{
                    height: '42px',
                    padding: '0 20px',
                    fontSize: '12px',
                    fontWeight: 700,
                    backgroundColor: 'var(--ref-royal-gold)',
                    color: 'var(--ref-deep-navy)',
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Navigation size={14} />
                  <span>Start GPS Route</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transit Guidance Across Lucknow */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>LOCAL TRANSIT GUIDANCE</p>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
                Arriving from Across Lucknow
              </h2>
            </div>
            <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
              Helpful driving and transit guidance from Lucknow’s major transit hubs and intersections.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {transitTips.map((tip, idx) => (
              <article
                key={idx}
                style={{
                  backgroundColor: 'var(--ref-warm-ivory)',
                  border: '1px solid var(--ref-border-gold)',
                  borderRadius: '18px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ref-dark-gold)', marginBottom: '8px' }}>
                    <Car size={18} />
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Transit Route
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--ref-deep-navy)', margin: '0 0 10px' }}>
                    {tip.title}
                  </h3>
                  <p style={{ color: 'var(--ref-muted-text)', fontSize: '13.5px', lineHeight: '1.6', margin: '0 0 16px' }}>
                    {tip.route}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid var(--ref-border-gold)', paddingTop: '12px', fontSize: '12px', fontWeight: 600, color: 'var(--ref-deep-navy)' }}>
                  {tip.distance}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
