'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, MapPin, ArrowRight, Building2 } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

function PhoneOutlineIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ref-call-icon"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function CalendarBookIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="17" rx="2.5" />
      <line x1="16" y1="2.5" x2="16" y2="6" />
      <line x1="8" y1="2.5" x2="8" y2="6" />
      <line x1="3" y1="9.5" x2="21" y2="9.5" />
      <circle cx="8.5" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="17" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="17" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Header() {
  const { db, activeProperties } = useCms();
  const [menuOpen, setMenuOpen] = useState(false);
  const [propDropdownOpen, setPropDropdownOpen] = useState(false);
  const [mobilePropsOpen, setMobilePropsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const tel = db.brandContent.centralSupportPhone.replace(/\s/g, '');
  const isPropertiesActive = pathname === '/properties' || pathname?.startsWith('/properties/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPropDropdownOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        document.body.classList.toggle('menu-open', next);
      }
      return next;
    });
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setPropDropdownOpen(false);
    if (typeof document !== 'undefined') {
      document.body.classList.remove('menu-open');
    }
  };

  return (
    <header className={`ref-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="ref-header-inner">
        {/* Left Brand Identity */}
        <Link href="/" className="ref-brand" onClick={closeMenu} aria-label="Hotel Riwaaz Inn Home">
          <div className="ref-monogram">
            <span>R</span>
          </div>
          <div className="ref-brand-text">
            <span className="ref-brand-title">{db.brandContent.brandName}</span>
            <span className="ref-brand-sub">{db.brandContent.headerSubtitle}</span>
          </div>
        </Link>

        {/* Center Navigation with Multi-Property Dropdown */}
        <nav className="ref-nav mp-header-nav" aria-label="Main navigation">
          <Link
            href="/"
            className={`ref-nav-link ${pathname === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            HOME
            {pathname === '/' && <span className="ref-nav-indicator" />}
          </Link>

          {/* OUR PROPERTIES Dropdown (Shows Hotel 01, Hotel 02 & Dynamic 3rd+ Hotels) */}
          <div
            className="mp-nav-dropdown-wrap"
            ref={dropdownRef}
            onMouseEnter={() => setPropDropdownOpen(true)}
            onMouseLeave={() => setPropDropdownOpen(false)}
          >
            <button
              type="button"
              className={`ref-nav-link mp-nav-dropdown-btn ${isPropertiesActive ? 'active' : ''}`}
              onClick={() => setPropDropdownOpen((v) => !v)}
              aria-expanded={propDropdownOpen}
              aria-haspopup="menu"
            >
              <span>OUR HOTELS ({activeProperties.length})</span>
              <ChevronDown
                size={13}
                className={`mp-dropdown-chevron ${propDropdownOpen ? 'open' : ''}`}
              />
              {isPropertiesActive && <span className="ref-nav-indicator" />}
            </button>

            {propDropdownOpen && (
              <div className="mp-nav-dropdown-menu" role="menu">
                <div className="mp-dropdown-head">
                  <span>SELECT A LUCKNOW HOTEL</span>
                  <Link href="/properties" onClick={closeMenu} className="mp-dropdown-all-link">
                    Compare All &rarr;
                  </Link>
                </div>

                <div className="mp-dropdown-list">
                  {activeProperties.map((prop) => (
                    <Link
                      key={prop.id}
                      href={`/properties/${prop.slug}`}
                      onClick={closeMenu}
                      className={`mp-dropdown-property-item ${
                        pathname === `/properties/${prop.slug}` ? 'active' : ''
                      }`}
                      role="menuitem"
                    >
                      <img src={prop.heroImage} alt={prop.shortName} className="mp-dropdown-thumb" />
                      <div className="mp-dropdown-info">
                        <span className="mp-dropdown-code">{prop.code}</span>
                        <strong>{prop.shortName}</strong>
                        <small>
                          <MapPin size={11} />
                          {prop.branchArea}
                        </small>
                      </div>
                      <ArrowRight size={15} className="mp-dropdown-arrow" />
                    </Link>
                  ))}
                </div>

                <div className="mp-dropdown-footer">
                  <Link
                    href="/booking?mode=compare"
                    onClick={closeMenu}
                    className="mp-dropdown-compare-cta"
                  >
                    <Building2 size={14} />
                    <span>Compare Both Hotels &amp; Live Rates</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`ref-nav-link ${pathname?.startsWith('/about') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            ABOUT US
            {pathname?.startsWith('/about') && <span className="ref-nav-indicator" />}
          </Link>

          <Link
            href="/rooms"
            className={`ref-nav-link ${
              pathname?.startsWith('/rooms') || pathname?.startsWith('/room-details')
                ? 'active'
                : ''
            }`}
            onClick={closeMenu}
          >
            ROOMS &amp; SUITES
            {(pathname?.startsWith('/rooms') || pathname?.startsWith('/room-details')) && (
              <span className="ref-nav-indicator" />
            )}
          </Link>

          <Link
            href="/amenities"
            className={`ref-nav-link ${pathname?.startsWith('/amenities') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            AMENITIES
            {pathname?.startsWith('/amenities') && <span className="ref-nav-indicator" />}
          </Link>

          <Link
            href="/gallery"
            className={`ref-nav-link ${pathname?.startsWith('/gallery') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            GALLERY
            {pathname?.startsWith('/gallery') && <span className="ref-nav-indicator" />}
          </Link>

          <Link
            href="/contact"
            className={`ref-nav-link ${pathname?.startsWith('/contact') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            CONTACT US
            {pathname?.startsWith('/contact') && <span className="ref-nav-indicator" />}
          </Link>
        </nav>

        {/* Right Actions — Phone Pill + Solid Gold BOOK NOW Pill */}
        <div className="ref-header-actions">
          <a
            href={`tel:${tel}`}
            className="ref-call-btn"
            aria-label={`Call ${db.brandContent.centralSupportPhone}`}
          >
            <PhoneOutlineIcon />
            <span className="ref-call-number">{db.brandContent.centralSupportPhone}</span>
          </a>

          <Link href="/booking" className="ref-book-btn">
            <CalendarBookIcon />
            <span>BOOK NOW</span>
          </Link>

          <button
            className="ref-menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Out Drawer */}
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
              <span className="ref-brand-title">{db.brandContent.brandName}</span>
              <span className="ref-brand-sub">{db.brandContent.headerSubtitle}</span>
            </div>
          </div>
          <button onClick={closeMenu} className="ref-drawer-close" aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <nav className="ref-mobile-nav">
          <Link
            href="/"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname === '/' ? 'active' : ''}`}
          >
            HOME
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobilePropsOpen((v) => !v)}
              className={`ref-mobile-link mp-mobile-accordion-btn ${
                isPropertiesActive ? 'active' : ''
              }`}
            >
              <span>OUR HOTELS ({activeProperties.length})</span>
              <ChevronDown size={18} className={mobilePropsOpen ? 'rotate-180' : ''} />
            </button>
            {mobilePropsOpen && (
              <div className="mp-mobile-sublinks">
                {activeProperties.map((prop) => (
                  <Link
                    key={prop.id}
                    href={`/properties/${prop.slug}`}
                    onClick={closeMenu}
                    className="mp-mobile-sublink"
                  >
                    <span className="mp-sublink-code">{prop.code}</span>
                    <span>{prop.shortName}</span>
                  </Link>
                ))}
                <Link href="/properties" onClick={closeMenu} className="mp-mobile-sublink compare">
                  <span>Compare All Hotels &rarr;</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/about"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname?.startsWith('/about') ? 'active' : ''}`}
          >
            ABOUT US
          </Link>
          <Link
            href="/rooms"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname?.startsWith('/rooms') ? 'active' : ''}`}
          >
            ROOMS &amp; SUITES
          </Link>
          <Link
            href="/amenities"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname?.startsWith('/amenities') ? 'active' : ''}`}
          >
            AMENITIES
          </Link>
          <Link
            href="/gallery"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname?.startsWith('/gallery') ? 'active' : ''}`}
          >
            GALLERY
          </Link>
          <Link
            href="/contact"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname?.startsWith('/contact') ? 'active' : ''}`}
          >
            CONTACT US
          </Link>
          <Link
            href="/admin"
            onClick={closeMenu}
            className={`ref-mobile-link ${pathname === '/admin' ? 'active' : ''}`}
          >
            ADMIN PANEL
          </Link>
        </nav>

        <div className="ref-mobile-drawer-footer">
          <Link href="/booking" onClick={closeMenu} className="ref-book-btn">
            <CalendarBookIcon />
            <span>BOOK NOW</span>
          </Link>
          <a href={`tel:${tel}`} className="ref-call-btn">
            <PhoneOutlineIcon />
            <span>{db.brandContent.centralSupportPhone}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
