'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  ChevronDown,
  Plus,
  Minus,
  Check,
} from 'lucide-react';

export default function ReferenceBookingPanel() {
  const router = useRouter();

  // Dates state
  const [minDate, setMinDate] = useState('');
  const [checkin, setCheckin] = useState('2026-11-25');
  const [checkout, setCheckout] = useState('2026-11-26');

  // Guests popover state
  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [rooms, setRooms] = useState(1);

  // Location selector state
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(
    'Hotel Riwaaz Inn, Sitapur Road (Sitapur Road)'
  );

  const popoverRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMinDate('2026-11-27');
    setCheckin('2026-11-27');
    setCheckout('2026-11-28');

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkin,
      checkout,
      adults: String(adults),
      children: String(childrenCount),
      rooms: String(rooms),
      location: selectedLocation,
    });
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="ref-booking-wrapper">
      <div className="ref-booking-panel">
        <form onSubmit={handleSearch} className="ref-booking-grid">
          {/* 1. HOTEL LOCATION */}
          <div className="ref-field-col location-col" ref={locationRef}>
            <div className="ref-field-label">
              <MapPin size={14} className="text-gold" />
              <span>HOTEL LOCATION</span>
            </div>
            <button
              type="button"
              className="ref-field-input-btn"
              onClick={() => {
                setLocationOpen(!locationOpen);
                setGuestPopoverOpen(false);
              }}
              aria-haspopup="listbox"
              aria-expanded={locationOpen}
            >
              <span className="truncate">{selectedLocation}</span>
              <ChevronDown size={14} className="ref-chevron" />
            </button>

            {locationOpen && (
              <div className="ref-dropdown-menu">
                <button
                  type="button"
                  className={`ref-dropdown-item ${
                    selectedLocation.includes('Sitapur Road') ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setSelectedLocation('Hotel Riwaaz Inn, Sitapur Road (Sitapur Road)');
                    setLocationOpen(false);
                  }}
                >
                  <MapPin size={14} />
                  <span>Hotel Riwaaz Inn, Sitapur Road (Opp. BM Hospital)</span>
                  {selectedLocation.includes('Sitapur Road') && <Check size={14} className="ml-auto text-gold" />}
                </button>
              </div>
            )}
          </div>

          {/* 2. CHECK-IN */}
          <div className="ref-field-col date-col">
            <div className="ref-field-label">
              <Calendar size={14} className="text-gold" />
              <span>CHECK-IN</span>
            </div>
            <div className="ref-date-box">
              <span className="ref-date-text">{formatDateDisplay(checkin)}</span>
              <input
                type="date"
                min={minDate}
                value={checkin}
                onChange={(e) => {
                  setCheckin(e.target.value);
                  if (checkout && e.target.value >= checkout) {
                    const next = new Date(e.target.value);
                    next.setDate(next.getDate() + 1);
                    setCheckout(next.toISOString().slice(0, 10));
                  }
                }}
                className="ref-hidden-date-input"
                aria-label="Check-in Date"
                required
              />
              <Calendar size={15} className="ref-field-icon" />
            </div>
          </div>

          {/* 3. CHECK-OUT */}
          <div className="ref-field-col date-col">
            <div className="ref-field-label">
              <Calendar size={14} className="text-gold" />
              <span>CHECK-OUT</span>
            </div>
            <div className="ref-date-box">
              <span className="ref-date-text">{formatDateDisplay(checkout)}</span>
              <input
                type="date"
                min={checkin || minDate}
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                className="ref-hidden-date-input"
                aria-label="Check-out Date"
                required
              />
              <Calendar size={15} className="ref-field-icon" />
            </div>
          </div>

          {/* 4. GUESTS */}
          <div className="ref-field-col guests-col" ref={popoverRef}>
            <div className="ref-field-label">
              <Users size={14} className="text-gold" />
              <span>GUESTS</span>
            </div>
            <button
              type="button"
              className="ref-field-input-btn"
              onClick={() => {
                setGuestPopoverOpen(!guestPopoverOpen);
                setLocationOpen(false);
              }}
              aria-haspopup="dialog"
              aria-expanded={guestPopoverOpen}
            >
              <span>
                {adults} Adult{adults > 1 ? 's' : ''}
                {childrenCount > 0 ? `, ${childrenCount} Child` : ''}, {rooms} Room{rooms > 1 ? 's' : ''}
              </span>
              <ChevronDown size={14} className="ref-chevron" />
            </button>

            {/* Custom Accessible Guest Counter Popover */}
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

          {/* 5. CHECK AVAILABILITY BUTTON */}
          <div className="ref-action-col">
            <button type="submit" className="ref-avail-btn">
              <Search size={18} strokeWidth={2.4} />
              <span className="ref-avail-label">
                <span>CHECK</span>
                <span>AVAILABILITY</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
