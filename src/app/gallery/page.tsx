import type { Metadata } from 'next';
import Link from 'next/link';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'The Gallery | Hotel Riwaaz Inn, Lucknow',
  description: 'Explore the rooms, reception, exterior and details of Hotel Riwaaz Inn by location.',
};

export default function GalleryPage() {
  return <section className="riwaaz-gallery-page">
    <div className="riwaaz-gallery-shell">
      <nav className="riwaaz-gallery-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Gallery</span></nav>
      <header className="riwaaz-gallery-intro">
        <div><p className="riwaaz-gallery-kicker"><span/> THE RIWAAZ COLLECTION</p><h1>Every stay.<br/><em>A closer look.</em></h1></div>
        <div className="riwaaz-gallery-intro-copy"><p>Explore the spaces, details and atmosphere of our Lucknow hotels. Select a location to discover its photo archive.</p><Link href="/booking" className="riwaaz-archive-link">Plan your stay <span aria-hidden="true">↗</span></Link></div>
      </header>
      <GalleryGrid />
      <footer className="riwaaz-gallery-end"><div><span>YOUR STAY STARTS HERE</span><h2>Find your next room.</h2></div><Link className="riwaaz-archive-link" href="/booking">Book via WhatsApp <span aria-hidden="true">↗</span></Link></footer>
    </div>
  </section>;
}
