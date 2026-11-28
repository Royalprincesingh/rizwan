import Link from 'next/link';

export default function CTA() {
  return (
    <section className="cta">
      <div>
        <p className="eyebrow">YOUR LUCKNOW STAY</p>
        <h2>Let’s plan a comfortable arrival.</h2>
      </div>
      <Link className="button light" href="/booking">
        Start an enquiry <span>→</span>
      </Link>
    </section>
  );
}
