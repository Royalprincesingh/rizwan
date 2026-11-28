import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import GsapAnimations from '@/components/GsapAnimations';
import FloatingConcierge from '@/components/FloatingConcierge';
import '@/styles/global.css';
import '@/styles/authentic.css';
import '@/styles/reference-design.css';
import '@/styles/animations.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hotelriwaazinn.example'),
  title: 'Hotel Riwaaz Inn, Lucknow | Clean Rooms, Stay in Comfort & Elegance',
  description:
    'Hotel Riwaaz Inn, Lucknow. A premium stay on Sitapur Road blending modern comfort with timeless hospitality. Air conditioned rooms, high-speed Wi-Fi, on-site parking and 24/7 guest assistance.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Hotel Riwaaz Inn, Lucknow | Stay in Comfort & Elegance',
    description: 'A premium stay in the heart of Lucknow, blending modern comfort with timeless hospitality.',
    images: ['/images/editorial/og-image.jpg'],
  },
};

const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Hotel Riwaaz Inn',
  description:
    'Hotel Riwaaz Inn, Lucknow. A welcoming stay blending modern comfort with timeless hospitality.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No. 45, Bhadhauli, Sitapur Rd, opposite BM Hospital',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226201',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.9481507,
    longitude: 80.9284984,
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
        <a className="skip" href="#main">
          Skip to content
        </a>
        <GsapAnimations />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <FloatingConcierge />
      </body>
    </html>
  );
}
