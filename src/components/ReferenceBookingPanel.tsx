'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Plus, Minus, Check } from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { indiaToday, addDays } from '@/lib/whatsappBooking.mjs';

function LocationPinSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

function CalendarDotsSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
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

function GuestsSvg() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
    </svg>
  );
}

function SearchLensSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7.2" />
      <line x1="20.5" y1="20.5" x2="16.3" y2="16.3" />
    </svg>
  );
}

export default function ReferenceBookingPanel() {
  const router = useRouter();
  const { activeProperties } = useCms();

  const [minDate, setMinDate] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');

  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [rooms, setRooms] = useState(1);

  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');

  const popoverRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = indiaToday();
    setMinDate(current);
    setCheckin(current);
    setCheckout(addDays(current,1));
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setGuestPopoverOpen(false);
      }
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDateDisplay = (isoStr: string) => {
    if (!isoStr) return '';
    const [y, m, d] = isoStr.split('-');
    return `${d}-${m}-${y}`;
  };

  const selectedLocationLabel = (() => {
    if (selectedPropertyId === 'all') return 'Hotel Riwaaz Inn, Lucknow';
    const found = activeProperties.find((p) => p.id === selectedPropertyId);
    return found ? found.shortName : 'Hotel Riwaaz Inn, Lucknow';
  })();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkin,
      checkout,
      adults: String(adults),
      children: String(childrenCount),
      rooms: String(rooms),
    });
    if (selectedPropertyId === 'all') {
      params.set('mode', 'compare');
    } else {
      params.set('property', selectedPropertyId);
    }
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="ref-booking-wrapper">
      <div className="ref-booking-shell">
        <div className="ref-booking-panel">
          <form onSubmit={handleSearch} className="ref-booking-grid">
            {/* 1. HOTEL LOCATION */}
            <div className="ref-field-col location-col" ref={locationRef}>
              <button
                type="button"
                className="ref-field-trigger"
                onClick={() => {
                  setLocationOpen(!locationOpen);
                  setGuestPopoverOpen(false);
                }}
                aria-haspopup="listbox"
                aria-expanded={locationOpen}
              >
                <span className="ref-field-lead-icon">
                  <LocationPinSvg />
                </span>
                <span className="ref-field-stack">
                  <span className="ref-field-label">HOTEL LOCATION</span>
                  <span className="ref-field-value truncate">{selectedLocationLabel}</span>
                </span>
                <ChevronDown size={17} strokeWidth={1.9} className="ref-chevron" />
              </button>

              {locationOpen && (
                <div className="ref-dropdown-menu" role="listbox">
                  <button
                    type="button"
                    className={`ref-dropdown-item ${selectedPropertyId === 'all' ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedPropertyId('all');
                      setLocationOpen(false);
                    }}
                  >
                    <LocationPinSvg />
                    <div className="mp-select-item-copy">
                      <strong>Hotel Riwaaz Inn, Lucknow</strong>
                      <small>All Locations · Choose Your Hotel</small>
                    </div>
                    {selectedPropertyId === 'all' && <Check size={14} className="ml-auto text-gold" />}
                  </button>

                  {activeProperties.map((prop) => (
                    <button
                      key={prop.id}
                      type="button"
                      className={`ref-dropdown-item ${
                        selectedPropertyId === prop.id ? 'selected' : ''
                      }`}
                      onClick={() => {
                        setSelectedPropertyId(prop.id);
                        setLocationOpen(false);
                      }}
                    >
                      <LocationPinSvg />
                      <div className="mp-select-item-copy">
                        <strong>{prop.shortName}</strong>
                        <small>
                          {prop.branchArea} &middot; From ₹
                          {prop.startingPrice.toLocaleString('en-IN')}/night
                        </small>
                      </div>
                      {selectedPropertyId === prop.id && (
                        <Check size={14} className="ml-auto text-gold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 2. CHECK-IN */}
            <div className="ref-field-col date-col checkin-col">
              <div className="ref-field-trigger">
                <span className="ref-field-lead-icon">
                  <CalendarDotsSvg />
                </span>
                <span className="ref-field-stack">
                  <span className="ref-field-label">CHECK-IN</span>
                  <span className="ref-field-value">{formatDateDisplay(checkin)}</span>
                </span>
                <input
                  type="date"
                  min={minDate}
                  value={checkin}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    setCheckin(val);
                    if (checkout && val >= checkout) {
                      const next = new Date(val);
                      if (!isNaN(next.getTime())) {
                        next.setDate(next.getDate() + 1);
                        setCheckout(next.toISOString().slice(0, 10));
                      }
                    }
                  }}
                  className="ref-hidden-date-input"
                  aria-label="Check-in Date"
                  required
                />
              </div>
            </div>

            {/* 3. CHECK-OUT */}
            <div className="ref-field-col date-col checkout-col">
              <div className="ref-field-trigger">
                <span className="ref-field-lead-icon">
                  <CalendarDotsSvg />
                </span>
                <span className="ref-field-stack">
                  <span className="ref-field-label">CHECK-OUT</span>
                  <span className="ref-field-value">{formatDateDisplay(checkout)}</span>
                </span>
                <input
                  type="date"
                  min={checkin || minDate}
                  value={checkout}
                  onChange={(e) => {
                    if (e.target.value) setCheckout(e.target.value);
                  }}
                  className="ref-hidden-date-input"
                  aria-label="Check-out Date"
                  required
                />
              </div>
            </div>

            {/* 4. GUESTS */}
            <div className="ref-field-col guests-col" ref={popoverRef}>
              <button
                type="button"
                className="ref-field-trigger"
                onClick={() => {
                  setGuestPopoverOpen(!guestPopoverOpen);
                  setLocationOpen(false);
                }}
                aria-haspopup="dialog"
                aria-expanded={guestPopoverOpen}
              >
                <span className="ref-field-lead-icon">
                  <GuestsSvg />
                </span>
                <span className="ref-field-stack">
                  <span className="ref-field-label">GUESTS</span>
                  <span className="ref-field-value">
                    {adults} Adult{adults > 1 ? 's' : ''}
                    {childrenCount > 0 ? `, ${childrenCount} Child` : ''}, {rooms} Room
                    {rooms > 1 ? 's' : ''}
                  </span>
                </span>
                <ChevronDown size={17} strokeWidth={1.9} className="ref-chevron" />
              </button>

              {guestPopoverOpen && (
                <div className="ref-guest-popover">
                  <div className="ref-counter-row">
                    <div>
                      <strong>Adults</strong>
                      <small>Ages 12+</small>
                    </div>
                    <div className="ref-counter-controls">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        disabled={adults <= 1}
                        aria-label="Decrease Adults"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults(Math.min(10, adults + 1))}
                        aria-label="Increase Adults"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="ref-counter-row">
                    <div>
                      <strong>Children</strong>
                      <small>Ages 0 - 11</small>
                    </div>
                    <div className="ref-counter-controls">
                      <button
                        type="button"
                        onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                        disabled={childrenCount <= 0}
                        aria-label="Decrease Children"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{childrenCount}</span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount(Math.min(6, childrenCount + 1))}
                        aria-label="Increase Children"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="ref-counter-row">
                    <div>
                      <strong>Rooms</strong>
                      <small>Required rooms</small>
                    </div>
                    <div className="ref-counter-controls">
                      <button
                        type="button"
                        onClick={() => setRooms(Math.max(1, rooms - 1))}
                        disabled={rooms <= 1}
                        aria-label="Decrease Rooms"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{rooms}</span>
                      <button
                        type="button"
                        onClick={() => setRooms(Math.min(5, rooms + 1))}
                        aria-label="Increase Rooms"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="ref-popover-done-btn"
                    onClick={() => setGuestPopoverOpen(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            {/* 5. BOOK VIA WHATSAPP BUTTON */}
            <div className="ref-action-col">
              <button type="submit" className="ref-avail-btn">
                <SearchLensSvg />
                <span>CHECK AVAILABILITY</span>
              </button>
            </div>
          </form>
        </div>

        {/* Metallic Champagne-Gold Pedestal Base Bar directly underneath Booking Panel */}
        <div className="ref-booking-pedestal" aria-hidden="true" />
      </div>
    </div>
  );
}
