'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Tag,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { BookingRecord, HotelProperty, RoomCategoryItem } from '@/data/multiPropertyData';

type HotelSelectionMode = 'compare' | string; // 'compare' or propertyId

export default function UnifiedBookingEngine() {
  const { db, activeProperties, createBooking } = useCms();

  // Step 1: Dates & Guests
  const [checkin, setCheckin] = useState('2026-11-28');
  const [checkout, setCheckout] = useState('2026-11-29');
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);

  // Step 2: Hotel Mode ('compare' or property.id)
  const [hotelMode, setHotelMode] = useState<HotelSelectionMode>('compare');

  // Step 3: Selected Room
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');

  // Step 4: Guest Details & Promo
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'Pay at Hotel' | 'UPI / Instant Deposit' | 'Corporate Billing'
  >('Pay at Hotel');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Step 5: Confirmed Booking Result
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Hydrate URL query parameters from Homepage Booking Bar or Room Cards
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const propParam = sp.get('property');
    const modeParam = sp.get('mode');
    const roomParam = sp.get('room');
    const ci = sp.get('checkin');
    const co = sp.get('checkout');
    const ad = sp.get('adults');
    const ch = sp.get('children');
    const rm = sp.get('rooms');
    const promoParam = sp.get('promo');

    if (ci) setCheckin(ci);
    if (co && (!ci || co > ci)) setCheckout(co);
    if (ad) setAdults(Math.max(1, Number(ad) || 2));
    if (ch) setChildrenCount(Math.max(0, Number(ch) || 0));
    if (rm) setRoomsCount(Math.max(1, Number(rm) || 1));
    if (promoParam) {
      setPromoInput(promoParam.toUpperCase());
      setAppliedPromoCode(promoParam.toUpperCase());
    }

    if (modeParam === 'compare') {
      setHotelMode('compare');
    } else if (propParam) {
      setHotelMode(propParam);
      setSelectedPropertyId(propParam);
    }

    if (roomParam) {
      setSelectedRoomId(roomParam);
      if (propParam) setSelectedPropertyId(propParam);
    }
  }, []);

  // Calculate stay nights & date range ISO list
  const { nights, stayDates } = useMemo(() => {
    if (!checkin || !checkout) return { nights: 1, stayDates: [] as string[] };
    const start = new Date(checkin);
    const end = new Date(checkout);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return { nights: 1, stayDates: [] as string[] };
    }
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const safeNights = Math.max(1, Math.min(90, diff));
    const dates: string[] = [];
    for (let i = 0; i < safeNights; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      if (!isNaN(d.getTime())) {
        dates.push(d.toISOString().slice(0, 10));
      }
    }
    return { nights: safeNights, stayDates: dates };
  }, [checkin, checkout]);

  const isRoomAvailableForDates = (room: RoomCategoryItem) => {
    if (room.availableCount < roomsCount) return false;
    return !stayDates.some((d) => room.blockedDates?.includes(d));
  };

  const visibleProperties: HotelProperty[] = useMemo(() => {
    if (hotelMode === 'compare') return activeProperties;
    const found = activeProperties.find((p) => p.id === hotelMode);
    return found ? [found] : activeProperties;
  }, [hotelMode, activeProperties]);

  const selectedPropertyObj = activeProperties.find((p) => p.id === selectedPropertyId);
  const selectedRoomObj = selectedPropertyObj?.rooms.find((r) => r.id === selectedRoomId);

  // Active Promo Calculation
  const activeOffer = useMemo(() => {
    if (!appliedPromoCode) return null;
    return (
      db.offers.find(
        (o) =>
          o.active &&
          o.code.toUpperCase() === appliedPromoCode.toUpperCase() &&
          (o.applicablePropertyId === 'all' || o.applicablePropertyId === selectedPropertyId)
      ) || null
    );
  }, [appliedPromoCode, db.offers, selectedPropertyId]);

  const pricing = useMemo(() => {
    if (!selectedRoomObj) {
      return { baseSubtotal: 0, discountAmount: 0, taxesAmount: 0, totalAmount: 0 };
    }
    const baseSubtotal = selectedRoomObj.offerPrice * nights * roomsCount;
    const discountAmount = activeOffer
      ? Math.round((baseSubtotal * activeOffer.discountPercent) / 100)
      : 0;
    const taxable = Math.max(0, baseSubtotal - discountAmount);
    const taxesAmount = Math.round(taxable * 0.12);
    const totalAmount = taxable + taxesAmount;
    return { baseSubtotal, discountAmount, taxesAmount, totalAmount };
  }, [selectedRoomObj, nights, roomsCount, activeOffer]);

  const handleSelectRoom = (propId: string, roomId: string) => {
    setSelectedPropertyId(propId);
    setSelectedRoomId(roomId);
    setFormError('');
    const el = document.getElementById('booking-guest-step');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    setAppliedPromoCode(promoInput.trim().toUpperCase());
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPropertyObj || !selectedRoomObj) {
      setFormError('Please select an available room first.');
      return;
    }
    if (!guestName.trim() || !guestPhone.trim()) {
      setFormError('Please enter guest full name and mobile number.');
      return;
    }
    if (checkout <= checkin) {
      setFormError('Check-out date must be after check-in date.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      const created = await createBooking({
        propertyId: selectedPropertyObj.id,
        propertyName: selectedPropertyObj.shortName,
        roomId: selectedRoomObj.id,
        roomName: selectedRoomObj.name,
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guestEmail: guestEmail.trim(),
        checkin,
        checkout,
        nights,
        adults,
        children: childrenCount,
        roomsCount,
        roomRatePerNight: selectedRoomObj.offerPrice,
        discountAmount: pricing.discountAmount,
        taxesAmount: pricing.taxesAmount,
        totalAmount: pricing.totalAmount,
        promoCode: activeOffer?.code,
        paymentMethod,
        paymentStatus: paymentMethod === 'UPI / Instant Deposit' ? 'Paid' : 'Pending at Hotel',
        bookingStatus: 'Confirmed',
        specialRequests: specialRequests.trim(),
      });
      setConfirmedBooking(created);
      window.scrollTo({ top: 140, behavior: 'smooth' });
    } catch {
      setFormError('Could not confirm booking right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBooking) {
    const bookedProp =
      db.properties.find((p) => p.id === confirmedBooking.propertyId) || activeProperties[0];
    const waText = encodeURIComponent(
      [
        `Hello ${confirmedBooking.propertyName},`,
        `My direct website booking is confirmed!`,
        `• Booking ID: ${confirmedBooking.referenceCode}`,
        `• Guest: ${confirmedBooking.guestName} (${confirmedBooking.guestPhone})`,
        `• Room: ${confirmedBooking.roomName} × ${confirmedBooking.roomsCount}`,
        `• Check-in: ${confirmedBooking.checkin} | Check-out: ${confirmedBooking.checkout} (${confirmedBooking.nights} Night(s))`,
        `• Total Tariff: ₹${confirmedBooking.totalAmount.toLocaleString('en-IN')} (${confirmedBooking.paymentMethod})`,
      ].join('\n')
    );

    return (
      <div className="mp-confirmed-voucher">
        <div className="mp-voucher-badge">
          <CheckCircle2 size={32} color="#15803d" />
          <div>
            <span>BOOKING CONFIRMED</span>
            <h2>Reference: {confirmedBooking.referenceCode}</h2>
          </div>
        </div>

        <p className="mp-voucher-lead">
          Thank you, <strong>{confirmedBooking.guestName}</strong>! Your reservation at{' '}
          <strong>{confirmedBooking.propertyName}</strong> has been recorded in our central
          Hotel Riwaaz Inn reservation desk.
        </p>

        <div className="mp-voucher-grid">
          <div>
            <span>Selected Property</span>
            <strong>{confirmedBooking.propertyName}</strong>
            <small>{bookedProp?.address}</small>
          </div>
          <div>
            <span>Room &amp; Occupancy</span>
            <strong>
              {confirmedBooking.roomName} &times; {confirmedBooking.roomsCount}
            </strong>
            <small>
              {confirmedBooking.adults} Adults
              {confirmedBooking.children > 0 ? `, ${confirmedBooking.children} Children` : ''}
            </small>
          </div>
          <div>
            <span>Stay Dates</span>
            <strong>
              {confirmedBooking.checkin} &rarr; {confirmedBooking.checkout}
            </strong>
            <small>{confirmedBooking.nights} Night(s)</small>
          </div>
          <div>
            <span>Total Payable</span>
            <strong>₹{confirmedBooking.totalAmount.toLocaleString('en-IN')}</strong>
            <small>
              {confirmedBooking.paymentMethod} ({confirmedBooking.paymentStatus})
            </small>
          </div>
        </div>

        <div className="mp-voucher-actions">
          <a
            href={`https://wa.me/${bookedProp?.whatsapp || '918765000122'}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mp-btn-gold"
          >
            <MessageCircle size={16} />
            <span>Share Voucher on Property WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="mp-btn-navy"
          >
            <Printer size={16} />
            <span>Print / Save Voucher</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmedBooking(null);
              setSelectedRoomId('');
            }}
            className="mp-btn-outline"
          >
            <span>Make Another Booking</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mp-booking-flow-wrap">
      {/* Visual Booking Flowchart Stepper */}
      <div className="mp-stepper-bar" aria-label="Booking Steps">
        <div className="mp-step-item active">
          <span className="mp-step-num">1</span>
          <span>Dates &amp; Guests</span>
        </div>
        <div className="mp-step-line" />
        <div className="mp-step-item active">
          <span className="mp-step-num">2</span>
          <span>Select / Compare Hotel</span>
        </div>
        <div className="mp-step-line" />
        <div className={`mp-step-item ${selectedRoomObj ? 'done' : 'active'}`}>
          <span className="mp-step-num">3</span>
          <span>Select Available Room</span>
        </div>
        <div className="mp-step-line" />
        <div className={`mp-step-item ${selectedRoomObj ? 'active' : ''}`}>
          <span className="mp-step-num">4</span>
          <span>Guest Details &amp; Confirm</span>
        </div>
      </div>

      {/* STEP 1 & 2: DATES, GUESTS & HOTEL SELECTOR / COMPARE MODE */}
      <div className="mp-engine-card">
        <div className="mp-engine-card-header">
          <div>
            <span className="mp-engine-step-tag">STEP 1 &amp; 2</span>
            <h3>Select Stay Dates, Guests &amp; Lucknow Property</h3>
          </div>

          {/* Hotel Switcher: Location 01 | Location 02 | Compare Both Hotels */}
          <div className="mp-hotel-mode-pills">
            {activeProperties.map((prop) => (
              <button
                key={prop.id}
                type="button"
                className={`mp-mode-pill ${hotelMode === prop.id ? 'active' : ''}`}
                onClick={() => setHotelMode(prop.id)}
              >
                <span>{prop.shortName}</span>
              </button>
            ))}
            <button
              type="button"
              className={`mp-mode-pill compare ${hotelMode === 'compare' ? 'active' : ''}`}
              onClick={() => setHotelMode('compare')}
            >
              <Building2 size={14} />
              <span>Compare All Hotels</span>
            </button>
          </div>
        </div>

        <div className="mp-engine-dates-grid">
          <label className="mp-engine-input-box">
            <span>
              <Calendar size={14} /> Check-in Date
            </span>
            <input
              type="date"
              value={checkin}
              min="2026-11-28"
              onChange={(e) => {
                setCheckin(e.target.value);
                if (checkout <= e.target.value) {
                  const next = new Date(e.target.value);
                  next.setDate(next.getDate() + 1);
                  setCheckout(next.toISOString().slice(0, 10));
                }
              }}
            />
          </label>

          <label className="mp-engine-input-box">
            <span>
              <Calendar size={14} /> Check-out Date ({nights} Night{nights > 1 ? 's' : ''})
            </span>
            <input
              type="date"
              value={checkout}
              min={checkin}
              onChange={(e) => setCheckout(e.target.value)}
            />
          </label>

          <label className="mp-engine-input-box">
            <span>
              <Users size={14} /> Adults
            </span>
            <select value={adults} onChange={(e) => setAdults(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                <option key={n} value={n}>
                  {n} Adult{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </label>

          <label className="mp-engine-input-box">
            <span>Children</span>
            <select
              value={childrenCount}
              onChange={(e) => setChildrenCount(Number(e.target.value))}
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} Child{n !== 1 ? 'ren' : ''}
                </option>
              ))}
            </select>
          </label>

          <label className="mp-engine-input-box">
            <span>Rooms Needed</span>
            <select value={roomsCount} onChange={(e) => setRoomsCount(Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} Room{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* STEP 3: AVAILABLE ROOMS (SIDE-BY-SIDE COMPARE OR SINGLE HOTEL) */}
      <div className="mp-engine-rooms-section">
        <div className="mp-engine-rooms-head">
          <div>
            <span className="mp-engine-step-tag">STEP 3 &bull; LIVE ROOM AVAILABILITY</span>
            <h3>
              {hotelMode === 'compare'
                ? 'Side-by-Side Rooms & Tariffs Across Locations'
                : `Available Rooms at ${visibleProperties[0]?.shortName}`}
            </h3>
          </div>
          {db.offers.filter((o) => o.active).length > 0 && (
            <div className="mp-promo-hint-banner">
              <Sparkles size={14} />
              <span>
                Active Promo Codes:{' '}
                {db.offers
                  .filter((o) => o.active)
                  .map((o) => `${o.code} (${o.discountPercent}% OFF)`)
                  .join(' • ')}
              </span>
            </div>
          )}
        </div>

        <div
          className={`mp-compare-columns ${
            visibleProperties.length > 1 ? 'multi' : 'single'
          }`}
        >
          {visibleProperties.map((prop) => (
            <div key={prop.id} className="mp-property-rooms-column">
              <div className="mp-col-property-banner">
                <div>
                  <span className="mp-inline-code-pill">{prop.code}</span>
                  <h4>{prop.shortName}</h4>
                  <small>
                    <MapPin size={12} /> {prop.branchArea} &middot; <Phone size={12} /> {prop.phone}
                  </small>
                </div>
                <Link href={`/properties/${prop.slug}`} className="mp-col-hotel-link">
                  Property Info &rarr;
                </Link>
              </div>

              <div className="mp-col-rooms-stack">
                {prop.rooms.map((room) => {
                  const available = isRoomAvailableForDates(room);
                  const isChosen =
                    selectedPropertyId === prop.id && selectedRoomId === room.id;

                  return (
                    <article
                      key={room.id}
                      className={`mp-selectable-room-card ${isChosen ? 'selected' : ''} ${
                        !available ? 'sold-out' : ''
                      }`}
                    >
                      <img src={room.image} alt={room.name} className="mp-sel-room-img" />

                      <div className="mp-sel-room-body">
                        <div className="mp-sel-room-top">
                          <div>
                            <h5>{room.name}</h5>
                            <small>
                              <BedDouble size={13} /> {room.bedType} &middot; {room.areaSqFt} sq.ft
                              &middot; {room.capacity}
                            </small>
                          </div>
                          <div className="mp-sel-room-price">
                            <del>₹{room.basePrice.toLocaleString('en-IN')}</del>
                            <strong>₹{room.offerPrice.toLocaleString('en-IN')}</strong>
                            <span>per night</span>
                          </div>
                        </div>

                        <div className="mp-sel-room-pills">
                          {room.features.slice(0, 4).map((f, idx) => (
                            <span key={idx}>{f}</span>
                          ))}
                        </div>

                        <div className="mp-sel-room-foot">
                          <span className={`mp-avail-status ${available ? 'ok' : 'no'}`}>
                            <ShieldCheck size={14} />
                            {available
                              ? `${room.availableCount} room(s) available for your dates`
                              : 'Unavailable for selected dates / count'}
                          </span>

                          <button
                            type="button"
                            disabled={!available}
                            onClick={() => handleSelectRoom(prop.id, room.id)}
                            className={`mp-select-room-btn ${isChosen ? 'chosen' : ''}`}
                          >
                            {isChosen ? (
                              <>
                                <Check size={15} /> Selected
                              </>
                            ) : (
                              <>
                                Select Room <ArrowRight size={14} />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STEP 4: GUEST DETAILS & CONFIRM BOOKING */}
      <div id="booking-guest-step" className="mp-checkout-grid">
        <form onSubmit={handleConfirmBooking} className="mp-engine-card mp-guest-form-card">
          <span className="mp-engine-step-tag">STEP 4 &bull; GUEST DETAILS</span>
          <h3>Enter Guest Information &amp; Confirm</h3>

          {formError && <div className="mp-form-alert">{formError}</div>}

          <div className="fields" style={{ marginTop: '18px' }}>
            <div className="field full">
              <label>Guest Full Name *</label>
              <input
                required
                placeholder="e.g. Vikramaditya Singh"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Mobile Number (WhatsApp) *</label>
              <input
                required
                type="tel"
                placeholder="+91 98765 43210"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="guest@example.com"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Payment Preference</label>
              <select
                value={paymentMethod}
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value as
                      | 'Pay at Hotel'
                      | 'UPI / Instant Deposit'
                      | 'Corporate Billing'
                  )
                }
              >
                <option value="Pay at Hotel">Pay at Hotel Front Desk</option>
                <option value="UPI / Instant Deposit">UPI / Instant Deposit</option>
                <option value="Corporate Billing">Corporate Billing</option>
              </select>
            </div>

            <div className="field">
              <label>Promo / Offer Code</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  placeholder="e.g. RIWAAZ10"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="mp-btn-navy"
                  style={{ height: '42px', padding: '0 16px', flexShrink: 0 }}
                >
                  <Tag size={14} /> Apply
                </button>
              </div>
              {appliedPromoCode && (
                <small style={{ color: activeOffer ? '#15803d' : '#b91c1c', fontWeight: 600 }}>
                  {activeOffer
                    ? `Applied ${activeOffer.code}: ${activeOffer.discountPercent}% discount!`
                    : `Promo "${appliedPromoCode}" is not applicable to this selection.`}
                </small>
              )}
            </div>

            <div className="field full">
              <label>Special Requests / Arrival Time</label>
              <textarea
                rows={2}
                placeholder="e.g. Airport pickup assistance, late check-in, extra pillow..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!selectedRoomObj || submitting}
            className="mp-confirm-submit-btn"
          >
            <CheckCircle2 size={18} />
            <span>
              {submitting
                ? 'Confirming Reservation...'
                : selectedRoomObj
                ? `Confirm Booking — ₹${pricing.totalAmount.toLocaleString('en-IN')}`
                : 'Select a Room Above to Confirm Booking'}
            </span>
          </button>
        </form>

        {/* Live Reservation Summary Sidebar */}
        <aside className="mp-summary-sidebar">
          <span className="mp-engine-step-tag">RESERVATION SUMMARY</span>
          <h4>{selectedPropertyObj ? selectedPropertyObj.shortName : 'No Room Selected Yet'}</h4>

          {selectedRoomObj && selectedPropertyObj ? (
            <>
              <p className="mp-sum-sub">{selectedPropertyObj.branchArea}</p>
              <div className="mp-sum-rows">
                <div>
                  <span>Room Category</span>
                  <strong>{selectedRoomObj.name}</strong>
                </div>
                <div>
                  <span>Check-in &rarr; Check-out</span>
                  <strong>
                    {checkin} &rarr; {checkout}
                  </strong>
                </div>
                <div>
                  <span>Duration &amp; Rooms</span>
                  <strong>
                    {nights} Night(s) &times; {roomsCount} Room(s)
                  </strong>
                </div>
                <div>
                  <span>Guests</span>
                  <strong>
                    {adults} Adults{childrenCount > 0 ? `, ${childrenCount} Children` : ''}
                  </strong>
                </div>
                <hr />
                <div>
                  <span>Room Tariff</span>
                  <strong>₹{pricing.baseSubtotal.toLocaleString('en-IN')}</strong>
                </div>
                {pricing.discountAmount > 0 && (
                  <div className="discount-row">
                    <span>Promo Discount ({activeOffer?.code})</span>
                    <strong>-₹{pricing.discountAmount.toLocaleString('en-IN')}</strong>
                  </div>
                )}
                <div>
                  <span>GST &amp; Hospitality Taxes (12%)</span>
                  <strong>₹{pricing.taxesAmount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="total-row">
                  <span>Total Amount</span>
                  <strong>₹{pricing.totalAmount.toLocaleString('en-IN')}</strong>
                </div>
              </div>
            </>
          ) : (
            <p className="mp-sum-empty">
              Choose any available room from Location 01 or Location 02 above to view your instant
              tariff breakdown and confirm your stay.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
