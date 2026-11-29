import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import GsapAnimations from '@/components/GsapAnimations';
import FloatingConcierge from '@/components/FloatingConcierge';
import { CmsProvider } from '@/context/CmsContext';
import '@/styles/global.css';
import '@/styles/authentic.css';
import '@/styles/reference-design.css';
import '@/styles/multi-property.css';
import '@/styles/animations.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hotelriwaazinn.example'),
  title: 'Hotel Riwaaz Inn, Lucknow | Two Locations · One Exceptional Experience',
  description:
    'Hotel Riwaaz Inn, Lucknow — One brand, two premier Lucknow locations, and one unified direct booking system. Explore Location 01 & Location 02 with indicative tariffs and direct WhatsApp booking enquiries.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Hotel Riwaaz Inn, Lucknow | Two Locations. One Exceptional Experience.',
    description:
      'Choose your perfect stay across Hotel Riwaaz Inn locations in Lucknow with our direct WhatsApp booking enquiry form.',
    images: ['/images/properties/property-01-hero.jpg'],
  },
};

const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Hotel Riwaaz Inn',
  description:
    'Hotel Riwaaz Inn, Lucknow — Multi-property hospitality brand offering comfort and elegance across Lucknow.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No. 45, Bhadhauli, Sitapur Rd, opposite BM Hospital',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226201',
    addressCountry: 'IN',
  },
  telephone: '+91 87650 00122',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
      </head>
      <body>
        <CmsProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <GsapAnimations />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <FloatingConcierge />
        </CmsProvider>
      </body>
    </html>
  );
}
