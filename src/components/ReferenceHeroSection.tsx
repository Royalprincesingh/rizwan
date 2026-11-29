'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { useCms } from '@/context/CmsContext';

function LotusDividerSvg() {
  return (
    <svg
      className="ref-lotus-svg"
      viewBox="0 0 46 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Center Petal */}
      <path
        d="M23 3C23 3 16.8 10.2 16.8 18.2C16.8 23 19.7 26.4 23 26.4C26.3 26.4 29.2 23 29.2 18.2C29.2 10.2 23 3 23 3Z"
        stroke="#ECC060"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left Petal */}
      <path
        d="M23 26.4C17.2 26.4 9.8 22.5 7 15C5.1 9.8 9.8 5.8 9.8 5.8C9.8 5.8 11.8 13 16.8 18.2"
        stroke="#ECC060"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Petal */}
      <path
        d="M23 26.4C28.8 26.4 36.2 22.5 39 15C40.9 9.8 36.2 5.8 36.2 5.8C36.2 5.8 34.2 13 29.2 18.2"
        stroke="#ECC060"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base Arc */}
      <path
        d="M12.5 29C17.2 30.6 28.8 30.6 33.5 29"
        stroke="#ECC060"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BedButtonSvg() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M5 9V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
      <path d="M7 9v2h4V9" />
      <path d="M13 9v2h4V9" />
      <line x1="2" y1="15" x2="22" y2="15" />
    </svg>
  );
}

function ArrowRightSvg() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

function PlayCircleButtonSvg() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="10.4 8.6 15.8 12 10.4 15.4 10.4 8.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Vector Golden Line-Art Lucknow Heritage Skyline
 * (Rumi Darwaza / Bara Imambara Gateway, Mughal Arcade, Minarets, Chhatri Dome, Trees & Hills)
 * Shared by both Desktop Clipped SVG and Mobile Hero Bottom Banner
 */
function LucknowHeritageSkylineGroup() {
  return (
    <g
      stroke="#E5B655"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {/* Left Distant Hill Arc */}
      <path d="M -8 525 Q 48 504 104 548" opacity="0.88" />

      {/* Left Scalloped Tree Cluster (x = 18..76) */}
      <path d="M 24 592 L 24 574 M 24 582 L 18 576 M 24 580 L 30 574" />
      <path d="M 14 574 C 10 568 15 560 22 562 C 25 555 35 555 37 562 C 44 561 48 569 42 575 C 45 581 37 586 31 583 L 19 583 C 13 585 9 579 14 574 Z" />
      <path d="M 56 592 L 56 577" />
      <path d="M 46 577 C 43 571 48 565 54 566 C 57 560 65 561 67 567 C 73 567 75 574 70 579 Z" />

      {/* Left Slender Minaret + 4-Arch Bara Imambara Arcade Wall (x = 84..185) */}
      {/* Left Minaret */}
      <rect x="84" y="532" width="8" height="58" fill="#091724" />
      <line x1="82" y1="532" x2="94" y2="532" />
      <line x1="82" y1="552" x2="94" y2="552" />
      <path d="M 84 532 Q 88 522 92 532" fill="#091724" />
      <line x1="88" y1="517" x2="88" y2="524" />

      {/* 4-Bay Arched Arcade Wall */}
      <rect x="92" y="554" width="78" height="36" fill="#091724" />
      <line x1="92" y1="558" x2="170" y2="558" />
      {/* Kangura Battlements */}
      <path d="M 94 554 V 550 H 99 V 554 M 105 554 V 550 H 110 V 554 M 116 554 V 550 H 121 V 554 M 127 554 V 550 H 132 V 554 M 138 554 V 550 H 143 V 554 M 149 554 V 550 H 154 V 554 M 160 554 V 550 H 165 V 554" />
      {/* 4 Pointed Mughal Arches */}
      <path d="M 97 590 V 572 Q 103 563 109 572 V 590" />
      <path d="M 115 590 V 572 Q 121 563 127 572 V 590" />
      <path d="M 133 590 V 572 Q 139 563 145 572 V 590" />
      <path d="M 151 590 V 572 Q 157 563 163 572 V 590" />

      {/* Taller Multi-Stage Minaret at x = 170..182 */}
      <rect x="170" y="514" width="11" height="74" fill="#091724" />
      <line x1="168" y1="514" x2="183" y2="514" />
      <line x1="168" y1="536" x2="183" y2="536" />
      <line x1="168" y1="556" x2="183" y2="556" />
      <rect x="172" y="502" width="7" height="12" fill="#091724" />
      <path d="M 171.5 502 Q 175.5 491 179.5 502" fill="#091724" />
      <line x1="175.5" y1="485" x2="175.5" y2="493" />

      {/* Courtyard Bush between Minaret & Rumi Darwaza */}
      <path d="M 190 584 C 187 576 193 569 200 571 C 204 564 214 565 216 572 C 222 572 224 579 219 584" />

      {/* ============================================================
          GRAND RUMI DARWAZA / BARA IMAMBARA GATEWAY (x = 226..396)
          ============================================================ */}
      {/* Left Flanking Wing */}
      <rect x="228" y="506" width="32" height="78" fill="#091724" />
      <line x1="226" y1="506" x2="260" y2="506" />
      <line x1="228" y1="530" x2="260" y2="530" />
      <line x1="228" y1="554" x2="260" y2="554" />
      {/* Left Corner Turret */}
      <rect x="226" y="485" width="7" height="21" fill="#091724" />
      <path d="M 225.5 485 Q 229.5 476 233.5 485" fill="#091724" />
      <line x1="229.5" y1="470" x2="229.5" y2="477" />
      {/* Left Wing Arched Niches */}
      <path d="M 237 528 V 516 Q 244 510 251 516 V 528" />
      <path d="M 237 552 V 540 Q 244 534 251 540 V 552" />
      <path d="M 236 582 V 565 Q 244 558 252 565 V 582" />

      {/* Right Flanking Wing */}
      <rect x="362" y="506" width="32" height="78" fill="#091724" />
      <line x1="362" y1="506" x2="396" y2="506" />
      <line x1="362" y1="530" x2="394" y2="530" />
      <line x1="362" y1="554" x2="394" y2="554" />
      {/* Right Corner Turret */}
      <rect x="389" y="485" width="7" height="21" fill="#091724" />
      <path d="M 388.5 485 Q 392.5 476 396.5 485" fill="#091724" />
      <line x1="392.5" y1="470" x2="392.5" y2="477" />
      {/* Right Wing Arched Niches */}
      <path d="M 371 528 V 516 Q 378 510 385 516 V 528" />
      <path d="M 371 552 V 540 Q 378 534 385 540 V 552" />
      <path d="M 370 582 V 565 Q 378 558 386 565 V 582" />

      {/* Central Grand Pishtaq Portal (x = 260..362) */}
      <rect x="260" y="482" width="102" height="100" fill="#091724" />
      <line x1="257" y1="482" x2="365" y2="482" />
      <line x1="260" y1="488" x2="362" y2="488" />

      {/* Guldasta Parapet Finials + Arched Roof Crest */}
      <path d="M 264 482 Q 311 462 358 482" fill="#091724" />
      <path d="M 268 480 V 472 M 277 477 V 469 M 286 474 V 466 M 295 472 V 464 M 327 472 V 464 M 336 474 V 466 M 345 477 V 469 M 354 480 V 472" />

      {/* Central Top Chhatri Crown & Kalash Finial (y = 430..470) */}
      <rect x="302" y="454" width="18" height="15" fill="#091724" />
      <line x1="299" y1="454" x2="323" y2="454" />
      <path d="M 303 454 C 303 442 319 442 319 454" fill="#091724" />
      <line x1="311" y1="431" x2="311" y2="444" />
      <circle cx="311" cy="437" r="1.8" fill="#E5B655" />

      {/* Outer Pointed Mughal Arch */}
      <path d="M 271 580 V 528 C 271 504 292 492 311 489 C 330 492 351 504 351 528 V 580" />
      {/* Inner Multi-Cusped Scalloped Arch */}
      <path d="M 280 580 V 533 C 280 514 296 502 311 498 C 326 502 342 514 342 533 V 580" />
      {/* Inner Recessed Gateway Portal + Radiating Ribs */}
      <path d="M 294 579 V 544 Q 311 528 328 544 V 579" />
      <line x1="311" y1="498" x2="311" y2="528" />
      <line x1="292" y1="507" x2="301" y2="533" />
      <line x1="330" y1="507" x2="321" y2="533" />
      {/* Spandrel Rosettes */}
      <circle cx="277" cy="498" r="3" />
      <circle cx="345" cy="498" r="3" />

      {/* ============================================================
          MID-RIGHT TREE + AWADHI CHHATRI PAVILION + RIGHT TREES
          ============================================================ */}
      {/* Lush Tree Cluster on Hill (x = 420..478) */}
      <path d="M 448 568 L 448 552 M 448 560 L 441 554 M 448 558 L 455 552" />
      <path d="M 426 556 C 421 549 427 540 435 542 C 439 533 453 533 457 541 C 466 540 472 549 465 556 C 468 563 458 568 451 564 L 434 564 C 427 567 421 562 426 556 Z" />

      {/* Awadhi Domed Chhatri Pavilion (x = 496..568, y = 492..565) */}
      {/* Plinth Base */}
      <rect x="498" y="556" width="66" height="8" fill="#091724" />
      <rect x="504" y="551" width="54" height="5" fill="#091724" />
      {/* Columns & Cusped Arches */}
      <line x1="509" y1="524" x2="509" y2="551" />
      <line x1="523" y1="524" x2="523" y2="551" />
      <line x1="539" y1="524" x2="539" y2="551" />
      <line x1="553" y1="524" x2="553" y2="551" />
      <path d="M 509 534 Q 516 527 523 534 M 523 533 Q 531 525 539 533 M 539 534 Q 546 527 553 534" />
      {/* Overhanging Chhajja Eaves */}
      <polygon points="497,524 565,524 558,519 504,519" fill="#091724" />
      {/* Drum & Ribbed Onion Dome */}
      <rect x="510" y="513" width="42" height="6" fill="#091724" />
      <path
        d="M 510 513 C 508 497 521 490 531 487 C 541 490 554 497 552 513 Z"
        fill="#091724"
      />
      {/* Dome Fluting Ribs & Finial */}
      <path d="M 531 487 V 513 M 522 491 Q 519 502 521 513 M 540 491 Q 543 502 541 513" />
      <line x1="531" y1="477" x2="531" y2="487" />
      <circle cx="531" cy="482" r="1.6" fill="#E5B655" />

      {/* Right Scalloped Trees on Slope (x = 582..676) */}
      <path d="M 608 574 L 608 558 M 608 565 L 602 559 M 608 564 L 614 558" />
      <path d="M 588 560 C 583 553 589 544 597 546 C 601 537 615 537 619 545 C 627 544 632 553 626 560 C 629 566 620 571 613 568 L 596 568 C 589 570 584 565 588 560 Z" />
      <path d="M 648 580 L 648 568" />
      <path d="M 636 569 C 633 563 638 557 644 558 C 647 553 656 553 658 559 C 664 559 667 566 661 571 Z" />

      {/* Foreground Masking Fill + Sweeping Double Golden Horizon Curves */}
      <path
        d="M 135 604 Q 365 548 585 562 Q 695 570 792 604 L 792 680 L 0 680 L 0 594 Q 72 590 135 604 Z"
        fill="#091724"
        stroke="none"
      />
      <path d="M 0 594 Q 72 590 148 598" strokeWidth="1.4" opacity="0.85" />
      <path d="M 135 601 Q 365 548 585 562 Q 695 570 790 602" strokeWidth="1.9" />
      <path d="M 218 602 Q 405 564 585 574 Q 680 580 762 603" strokeWidth="1.35" opacity="0.82" />
    </g>
  );
}

export default function ReferenceHeroSection() {
  const { activeProperties, db } = useCms();
  const [hoveredPropId, setHoveredPropId] = useState<string | null>(null);

  const previewProperty = activeProperties.find((p) => p.id === hoveredPropId) || null;
  const desktop = db.brandContent.homepageBannerDesktop || '/images/hero/riwaaz-luxury-room-hero.png';
  const mobile = db.brandContent.homepageBannerMobile || desktop;
  const heroBgUrl = previewProperty ? previewProperty.heroImage : desktop;
  const mobileBgUrl = previewProperty ? previewProperty.heroImage : mobile;

  return (
    <section className="ref-hero" aria-label="Welcome to Hotel Riwaaz Inn">
      {/* Right-Side Warm Sunlit Luxury Suite Photograph (Crossfades on Property Hover) */}
      <div
        className="ref-hero-photo"
        style={{
          '--riwaaz-hero-desktop': 'url('+JSON.stringify(heroBgUrl)+')',
          '--riwaaz-hero-mobile': 'url('+JSON.stringify(mobileBgUrl)+')',
          transition: 'background-image 0.35s ease',
        } as CSSProperties}
        aria-hidden="true"
      >
        {/* Mobile Bottom Curved Golden Divider */}
        <svg
          className="ref-mobile-photo-wave"
          viewBox="0 0 800 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,26 C220,62 560,-4 800,34 L800,58 L0,58 Z"
            fill="#091724"
          />
          <path
            d="M0,26 C220,62 560,-4 800,34"
            fill="none"
            stroke="#E7BA5E"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Subtle Floating 2-Hotel Direct Access Pills (Top-Right of Hero Photo on Desktop) */}
      <div className="mp-hero-floating-hotels" aria-label="Our Lucknow Hotel Locations">
        {activeProperties.map((prop, idx) => (
          <Link
            key={prop.id}
            href={`/properties/${prop.slug}`}
            className={`mp-hero-hotel-chip ${hoveredPropId === prop.id ? 'active-preview' : ''}`}
            onMouseEnter={() => setHoveredPropId(prop.id)}
            onMouseLeave={() => setHoveredPropId(null)}
          >
            <span className="mp-hero-chip-num">0{idx + 1}</span>
            <span className="mp-hero-chip-text">
              <strong>{prop.shortName.replace('Hotel Riwaaz Inn - ', '')}</strong>
              <small>
                <MapPin size={10} />
                {prop.branchArea.split('(')[0].trim()} &middot; ₹
                {prop.startingPrice.toLocaleString('en-IN')}
              </small>
            </span>
            <ArrowUpRight size={14} className="mp-hero-chip-arrow" />
          </Link>
        ))}
      </div>

      {/* Desktop Vector Navy Panel + Mandala Filigree + Clipped Lucknow Skyline + Gold S-Curve */}
      <svg
        className="ref-hero-curve-svg"
        viewBox="0 0 1672 680"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroNavyFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#081522" />
            <stop offset="55%" stopColor="#0a1928" />
            <stop offset="100%" stopColor="#091724" />
          </linearGradient>

          <linearGradient id="heroGoldCurveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDA94B" />
            <stop offset="50%" stopColor="#F5CF76" />
            <stop offset="100%" stopColor="#E2B150" />
          </linearGradient>

          <clipPath id="leftNavyCurveClip">
            <path d="M 0,0 L 566,0 C 665,118 695,290 738,435 C 768,535 805,620 845,680 L 0,680 Z" />
          </clipPath>
        </defs>

        {/* Solid Deep Royal Navy Left Panel */}
        <path
          d="M 0,0 L 566,0 C 665,118 695,290 738,435 C 768,535 805,620 845,680 L 0,680 Z"
          fill="url(#heroNavyFill)"
        />

        {/* Clipped Decorative Layer: Left Mandala Filigree + Bottom Lucknow Skyline */}
        <g clipPath="url(#leftNavyCurveClip)">
          {/* Subtle Far-Left Vertical Ornamental Mandala / Arch Filigree */}
          <g stroke="#35526E" strokeWidth="1.1" fill="none" opacity="0.28">
            <circle cx="-8" cy="145" r="92" />
            <circle cx="-8" cy="145" r="72" />
            <circle cx="-8" cy="145" r="52" />
            <path d="M -8,53 Q 48,98 -8,145 Q 48,192 -8,237" />
            <path d="M -8,73 Q 36,109 -8,145 Q 36,181 -8,217" />
            <circle cx="-8" cy="340" r="92" />
            <circle cx="-8" cy="340" r="72" />
            <circle cx="-8" cy="340" r="52" />
            <path d="M -8,248 Q 48,293 -8,340 Q 48,387 -8,432" />
            <line x1="22" y1="0" x2="22" y2="520" strokeDasharray="4 7" />
            <line x1="46" y1="0" x2="46" y2="520" opacity="0.5" />
          </g>

          {/* Golden Line-Art Lucknow Heritage Skyline */}
          <LucknowHeritageSkylineGroup />
        </g>

        {/* Crisp Golden S-Curve Divider Border */}
        <path
          d="M 566,0 C 665,118 695,290 738,435 C 768,535 805,620 845,680"
          fill="none"
          stroke="url(#heroGoldCurveGrad)"
          strokeWidth="2.5"
        />
      </svg>

      {/* Left Hero Copy & CTA Buttons */}
      <div className="ref-hero-inner">
        <div className="ref-hero-lotus">
          <span className="ref-lotus-line" />
          <LotusDividerSvg />
          <span className="ref-lotus-line" />
        </div>

        <p className="ref-hero-welcome">Experience the</p>
        <h1 className="ref-hero-title">Riwaaz of Lucknow</h1>
        <p className="ref-hero-sub">Stay in Comfort &amp; Elegance</p>
        <p className="ref-hero-desc">
          A premium urban stay in the heart of Lucknow, where
          <br className="ref-desc-br" /> modern comfort meets the timeless charm of Awadhi culture.
        </p>

        <div className="ref-hero-actions">
          <Link href="/booking" className="ref-hero-btn-primary">
            <BedButtonSvg />
            <span>BOOK YOUR STAY</span>
            <ArrowRightSvg />
          </Link>

          <Link href="/rooms" className="ref-hero-btn-secondary">
            <PlayCircleButtonSvg />
            <span>EXPLORE ROOMS</span>
          </Link>
        </div>

        {/* Mobile View Matching Vector Golden Lucknow Skyline */}
        <svg
          className="ref-hero-skyline-mobile"
          viewBox="8 426 675 182"
          fill="none"
          aria-hidden="true"
        >
          <LucknowHeritageSkylineGroup />
        </svg>
      </div>
    </section>
  );
}
