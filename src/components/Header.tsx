'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, CalendarDays, Menu, X } from 'lucide-react';
import { hotel } from '@/data/hotel';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/rooms', label: 'ROOMS & SUITES' },
  { href: '/amenities#dining', label: 'DINING' },
  { href: '/amenities', label: 'AMENITIES' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/contact', label: 'CONTACT US' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const tel = hotel.phone.replace(/\s/g, '');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        if (next) {
          document.body.classList.add('menu-open');
        } else {
          document.body.classList.remove('menu-open');
        }
      }
      return next;
    });
  };

  const closeMenu = () => {
    setMenuOpen(false);
    if (typeof document !== 'undefined') {
      document.body.classList.remove('menu-open');
    }
  };

  return (
    <header className={`ref-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="ref-header-inner">
        {/* Left Side Branding */}
        <Link href="/" className="ref-brand" onClick={closeMenu} aria-label="Hotel Riwaaz Inn Home">
          <div className="ref-monogram">
            <span>R</span>
          </div>
          <div className="ref-brand-text">
            <span className="ref-brand-title">HOTEL RIWAAZ INN</span>
            <span className="ref-brand-sub">LUCKNOW • MULTI-PROPERTY</span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="ref-nav" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ref-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
                {isActive && <span className="ref-nav-indicator" />}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Buttons */}
        <div className="ref-header-actions">
          <a href={`tel:${tel}`} className="ref-call-btn" aria-label={`Call ${hotel.phone}`}>
            <Phone size={14} className="text-gold" />
            <span className="hidden sm:inline">{hotel.phone}</span>
          </a>

          <Link href="/booking" className="ref-book-btn hidden md:inline-flex">
            <CalendarDays size={15} />
            <span>BOOK NOW</span>
          </Link>

          <button
            className="ref-menu-toggle md:hidden"
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`ref-mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
        style={!menuOpen ? { display: 'none' } : undefined}
      >
        <div className="ref-mobile-drawer-header">
          <div className="ref-brand">
            <div className="ref-monogram">
              <span>R</span>
            </div>
            <div className="ref-brand-text">
              <span className="ref-brand-title">HOTEL RIWAAZ INN</span>
              <span className="ref-brand-sub">LUCKNOW</span>
            </div>
          </div>
          <button onClick={closeMenu} className="ref-drawer-close" aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <nav className="ref-mobile-nav">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={`ref-mobile-link ${pathname === item.href ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ref-mobile-drawer-footer">
          <Link href="/booking" onClick={closeMenu} className="ref-book-btn w-full justify-center">
            <CalendarDays size={16} />
            <span>BOOK NOW</span>
          </Link>
          <a href={`tel:${tel}`} className="ref-call-btn w-full justify-center">
            <Phone size={15} />
            <span>Call: {hotel.phone}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
