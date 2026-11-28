import { Star, CheckCircle, MapPin, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Anand Verma',
    city: 'Kanpur',
    rating: 5,
    tag: 'Business Traveler',
    text: 'Very clean rooms with functioning AC and genuine power backup. Staff was polite and prompt. Located right on Sitapur Road which made transport very convenient.',
    date: 'Stayed Nov 2026'
  },
  {
    name: 'Pooja Srivastava',
    city: 'Lucknow Visit',
    rating: 5,
    tag: 'Family Stay',
    text: 'What you see in their photos is what you actually get. Clean bathrooms, fresh linens, and safe atmosphere opposite BM Hospital. Great value for money.',
    date: 'Stayed Oct 2026'
  },
  {
    name: 'Mohd. Tariq',
    city: 'Delhi',
    rating: 5,
    tag: 'Solo Traveler',
    text: 'Simple, comfortable and honest hospitality. Wi-Fi was fast and room service responded quickly. Will definitely recommend for anyone looking for a reliable stay on Sitapur Road.',
    date: 'Stayed Nov 2026'
  }
];

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GUEST EXPERIENCES</p>
            <h2>Trusted by guests,<br />verified in person.</h2>
          </div>
          <div className="reviews-summary-badge">
            <div className="rating-num">4.8</div>
            <div>
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#d7ad54" color="#d7ad54" />
                ))}
              </div>
              <p className="rating-label">Google Maps Guest Rating</p>
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <article key={i} className="testimonial-card">
              <Quote className="testimonial-quote-icon" size={32} />
              <div className="stars-row">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="#d7ad54" color="#d7ad54" />
                ))}
              </div>
              <p className="testimonial-text">“{r.text}”</p>
              <div className="testimonial-author">
                <div className="author-avatar">{r.name[0]}</div>
                <div>
                  <strong>{r.name}</strong>
                  <span className="author-meta">
                    <CheckCircle size={12} color="#192d27" /> {r.tag} · {r.city}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
