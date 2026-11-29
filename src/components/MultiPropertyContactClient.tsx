'use client';

import Link from 'next/link';
import {
  MapPin,
  Navigation,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useCms } from '@/context/CmsContext';

export default function MultiPropertyContactClient() {
  const { activeProperties } = useCms();

  return (
    <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow" style={{ color: 'var(--ref-dark-gold)' }}>
              SEPARATE FRONT DESKS &amp; GOOGLE MAPS
            </p>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--ref-deep-navy)' }}>
              Direct Contact for Each Property
            </h2>
          </div>
          <p className="lede" style={{ color: 'var(--ref-muted-text)' }}>
            Each Hotel Riwaaz Inn location operates its own 24×7 front desk phone line, WhatsApp
            desk, and GPS coordinates.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {activeProperties.map((prop) => {
            const tel = prop.phone.replace(/\s/g, '');
            return (
              <div
                key={prop.id}
                className="mp-property-contact-block"
              >
                <div className="contact-grid">
                  <div>
                    <span className="mp-inline-code-pill">{prop.code}</span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '30px',
                        color: 'var(--ref-deep-navy)',
                        margin: '10px 0 4px',
                      }}
                    >
                      {prop.shortName}
                    </h3>
                    <p style={{ color: 'var(--ref-dark-gold)', fontWeight: 600, marginBottom: '20px' }}>
                      {prop.branchArea}
                    </p>

                    <div className="contact-list">
                      <div className="contact-row">
                        <MapPin color="var(--ref-dark-gold)" />
                        <div>
                          <b style={{ color: 'var(--ref-deep-navy)' }}>Address</b>
                          <p>{prop.address}</p>
                        </div>
                      </div>
                      <div className="contact-row">
                        <Phone color="var(--ref-dark-gold)" />
                        <div>
                          <b style={{ color: 'var(--ref-deep-navy)' }}>Direct Phone</b>
                          <p>
                            <a href={`tel:${tel}`} style={{ fontWeight: 700 }}>
                              {prop.phone}
                            </a>{' '}
                            &middot; Secondary: {prop.secondaryPhone}
                          </p>
                        </div>
                      </div>
                      <div className="contact-row">
                        <Mail color="var(--ref-dark-gold)" />
                        <div>
                          <b style={{ color: 'var(--ref-deep-navy)' }}>Property Email</b>
                          <p>{prop.email}</p>
                        </div>
                      </div>
                      <div className="contact-row">
                        <Clock color="var(--ref-dark-gold)" />
                        <div>
                          <b style={{ color: 'var(--ref-deep-navy)' }}>Check-in / Check-out</b>
                          <p>
                            {prop.checkInTime} / {prop.checkOutTime} &middot; 24×7 Reception
                          </p>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '22px' }}>
                      <a
                        href={prop.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-btn-gold"
                      >
                        <Navigation size={15} />
                        <span>Google Maps</span>
                      </a>
                      <a
                        href={`https://wa.me/${prop.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-btn-outline"
                      >
                        <MessageCircle size={15} />
                        <span>WhatsApp Desk</span>
                      </a>
                      <Link href={`/properties/${prop.slug}`} className="mp-btn-navy">
                        <span>Property Page</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>

                  <div
                    style={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      border: '1px solid var(--ref-border-gold)',
                      minHeight: '360px',
                    }}
                  >
                    <iframe
                      title={`${prop.shortName} Google Map`}
                      src={prop.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0, minHeight: '360px' }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
