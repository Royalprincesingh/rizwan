import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  copy?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageHero({
  eyebrow,
  title,
  copy,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="ref-page-hero">
      <div className="ref-page-hero-overlay" />
      <div className="ref-page-hero-inner shell">
        {/* Breadcrumb Navigation */}
        <nav className="ref-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/" className="ref-breadcrumb-link">
            Home
          </Link>
          <ChevronRight size={13} className="ref-breadcrumb-sep" />
          {breadcrumbs && breadcrumbs.length > 0 ? (
            breadcrumbs.map((b, i) => (
              <span key={i} className="inline-flex items-center">
                {b.href ? (
                  <Link href={b.href} className="ref-breadcrumb-link">
                    {b.label}
                  </Link>
                ) : (
                  <span className="ref-breadcrumb-current">{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <ChevronRight size={13} className="ref-breadcrumb-sep" />
                )}
              </span>
            ))
          ) : (
            <span className="ref-breadcrumb-current">{title}</span>
          )}
        </nav>

        {/* Lotus Mini Emblem */}
        <div className="ref-page-lotus">
          <span className="ref-lotus-line" />
          <svg
            width="28"
            height="20"
            viewBox="0 0 36 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 1C18 1 12.5 7 12.5 14.5C12.5 19 15.2 22 18 22C20.8 22 23.5 19 23.5 14.5C23.5 7 18 1 18 1Z"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 22C13.5 22 7 18.5 4.5 12C2.8 7 6.8 3.5 6.8 3.5C6.8 3.5 8.5 10 12.5 14.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 22C22.5 22 29 18.5 31.5 12C33.2 7 29.2 3.5 29.2 3.5C29.2 3.5 27.5 10 23.5 14.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 24.5C9 26.5 27 26.5 34 24.5"
              stroke="#F4C45E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="ref-lotus-line" />
        </div>

        <p className="ref-page-eyebrow">{eyebrow}</p>
        <h1 className="ref-page-title">{title}</h1>
        {copy && <p className="ref-page-copy">{copy}</p>}
      </div>
    </section>
  );
}
