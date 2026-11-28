import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Link from 'next/link';
import { ShieldCheck, Lock, EyeOff, Server } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Hotel Riwaaz Inn, Lucknow',
  description:
    'Privacy Policy for Hotel Riwaaz Inn website. Learn how guest information is handled transparently and securely.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY & DATA POLICY"
        title="Privacy by Design, Simple & Transparent"
        copy="This website operates as a pure static portal. We do not sell, store, or harvest personal data."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section" style={{ backgroundColor: 'var(--ref-warm-ivory)' }}>
        <div className="shell" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <article
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--ref-border-gold)',
              borderRadius: '20px',
              padding: '48px 40px',
              boxShadow: '0 8px 30px rgba(7, 19, 31, 0.04)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ref-dark-gold)', marginBottom: '8px' }}>
              <ShieldCheck size={20} />
              <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Official Privacy Notice
              </span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: 'var(--ref-deep-navy)', margin: '0 0 8px' }}>
              Privacy Policy
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--ref-muted-text)', marginBottom: '32px' }}>
              Last updated: 25 November 2026 · Hotel Riwaaz Inn, Lucknow
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', color: 'var(--ref-dark-text)', fontSize: '15px', lineHeight: '1.75' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                  1. Information You Enter
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', margin: 0 }}>
                  The booking enquiry form on this website is processed entirely in your web browser. When
                  you click to copy your enquiry or send via WhatsApp, the formatted message is generated
                  locally on your device. We do not store or transmit your enquiry to any centralized database
                  server.
                </p>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                  2. Third-Party Services & Links
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', margin: 0 }}>
                  Links to external services such as Google Maps and Instagram navigate to third-party
                  platforms. When you interact with third-party sites, their respective privacy policies and
                  terms of service apply.
                </p>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                  3. Cookies & Analytics
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', margin: 0 }}>
                  This website does not currently deploy tracking cookies, fingerprinting scripts, or
                  intrusive advertising beacons. Your browsing session remains private and unprofiled.
                </p>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--ref-deep-navy)', marginBottom: '10px' }}>
                  4. Contact & Queries
                </h3>
                <p style={{ color: 'var(--ref-muted-text)', margin: 0 }}>
                  If you have questions regarding data privacy or guest identification policies at check-in,
                  please contact our hotel management directly via{' '}
                  <a href="mailto:hotelriwaazinn@gmail.com" style={{ color: 'var(--ref-royal-gold)', fontWeight: 600 }}>
                    hotelriwaazinn@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid var(--ref-border-gold)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
              <Link href="/" className="ref-card-btn">
                <span>← Return to Home</span>
              </Link>
              <Link href="/booking" className="ref-card-btn" style={{ backgroundColor: 'var(--ref-royal-gold)', color: 'var(--ref-deep-navy)' }}>
                <span>Booking Enquiry →</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
