'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, ArrowRight, ShieldCheck } from 'lucide-react';

export default function HeroBookingWidget() {
  const router = useRouter();
  const [minDate, setMinDate] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  useEffect(() => {
    const today = new Date();
    const todayStr = today.toISOString().slice(0, 10);
    setMinDate(todayStr);

    // Default dates: tomorrow and day after
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);

    setCheckin(tomorrow.toISOString().slice(0, 10));
    setCheckout(dayAfter.toISOString().slice(0, 10));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    if (guests) params.set('adults', guests);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="hero-booking-card shell">
      <div className="booking-widget-header">
        <div className="widget-badge">
          <ShieldCheck size={14} />
          <span>Direct Booking & Inquiry Guarantee</span>
        </div>
        <p className="widget-subtitle">Best Tariff · Zero Booking Fees · Prompt Response</p>
      </div>

      <form onSubmit={handleSearch} className="booking-widget-fields">
        {/* Check-in */}
        <div className="widget-field">
          <label htmlFor="hero-checkin">
            <Calendar size={14} />
            <span>Check-in Date</span>
          </label>
          <input
            id="hero-checkin"
            type="date"
            min={minDate}
            value={checkin}
            onChange={(e) => {
              setCheckin(e.target.value);
              if (checkout && e.target.value >= checkout) {
                const nextDay = new Date(e.target.value);
                nextDay.setDate(nextDay.getDate() + 1);
                setCheckout(nextDay.toISOString().slice(0, 10));
              }
            }}
            required
          />
        </div>

        {/* Check-out */}
        <div className="widget-field">
          <label htmlFor="hero-checkout">
            <Calendar size={14} />
            <span>Check-out Date</span>
          </label>
          <input
            id="hero-checkout"
            type="date"
            min={checkin || minDate}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            required
          />
        </div>

        {/* Guests */}
        <div className="widget-field">
          <label htmlFor="hero-guests">
            <Users size={14} />
            <span>Guests & Room</span>
          </label>
          <select
            id="hero-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Adult · 1 Room</option>
            <option value="2">2 Adults · 1 Room</option>
            <option value="3">3 Adults · 1 Room</option>
            <option value="4">4 Adults · 2 Rooms</option>
            <option value="5+">Family / Group (5+)</option>
          </select>
        </div>

        {/* Action Button */}
        <div className="widget-btn-wrap">
          <button type="submit" className="button gold widget-submit">
            <span>Check Tariff</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
