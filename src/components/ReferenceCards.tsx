import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const cards = [
  {
    image: '/images/editorial/about-hotel.webp',
    title: 'About Us',
    desc: 'Experience warm hospitality, modern amenities, and a relaxing stay at Hotel Riwaaz Inn, Lucknow.',
    btnLabel: 'Learn More',
    href: '/about',
  },
  {
    image: '/images/editorial/rooms-preview.webp',
    title: 'Rooms & Suites',
    desc: 'Thoughtfully designed rooms for business and leisure, with comfort and luxury in every stay.',
    btnLabel: 'View Rooms',
    href: '/rooms',
  },
  {
    image: '/images/editorial/gallery-preview.webp',
    title: 'Gallery',
    desc: 'Take a visual tour of our elegant reception, rooms, and premium hotel spaces.',
    btnLabel: 'Explore Gallery',
    href: '/gallery',
  },
];

export default function ReferenceCards() {
  return (
    <section className="ref-cards-section">
      <div className="ref-cards-container">
        {cards.map((c, i) => (
          <article key={i} className="ref-card group">
            <div className="ref-card-img-wrap">
              <img
                src={c.image}
                alt={c.title}
                className="ref-card-img"
                loading="lazy"
              />
            </div>
            <div className="ref-card-content">
              <h3 className="ref-card-title">{c.title}</h3>
              <p className="ref-card-desc">{c.desc}</p>
              <Link href={c.href} className="ref-card-btn">
                <span>{c.btnLabel}</span>
                <ChevronRight size={14} className="ref-btn-chevron" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
