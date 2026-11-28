'use client';

import { useState, useEffect } from 'react';
import { Copy, MessageCircle, Check, AlertCircle } from 'lucide-react';

export default function BookingForm() {
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [minDate, setMinDate] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    checkin: '',
    checkout: '',
    adults: '2',
    children: '0',
    rooms: '1',
    preference: '',
    requests: '',
    agreed: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const today = new Date();
    const todayStr = today.toISOString().slice(0, 10);
    setMinDate(todayStr);

    // Read query params from window on client
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const checkinParam = searchParams.get('checkin');
      const checkoutParam = searchParams.get('checkout');
      const adultsParam = searchParams.get('adults');
      const childrenParam = searchParams.get('children');
      const roomsParam = searchParams.get('rooms');
      const prefParam = searchParams.get('preference');

      setFormData((prev) => ({
        ...prev,
        checkin: checkinParam || prev.checkin || todayStr,
        checkout: checkoutParam || prev.checkout,
        adults: adultsParam || prev.adults || '2',
        children: childrenParam || prev.children || '0',
        rooms: roomsParam || prev.rooms || '1',
        preference: prefParam || prev.preference || '',
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const value =
      target.type === 'checkbox'
        ? (target as HTMLInputElement).checked
        : target.value;
    setFormData((prev) => ({ ...prev, [target.name]: value }));
  };

  const generateEnquiryText = () => {
    return [
      'Hello Hotel Riwaaz Inn (Lucknow),',
      '',
      'I would like to enquire about room availability & tariff:',
      '',
      `• Guest Name: ${formData.name}`,
      `• Mobile: ${formData.phone}`,
      `• Email: ${formData.email || 'N/A'}`,
      `• Check-in Date: ${formData.checkin}`,
      `• Check-out Date: ${formData.checkout}`,
      `• Guests: ${formData.adults} Adults${formData.children !== '0' ? `, ${formData.children} Children` : ''}`,
      `• Rooms: ${formData.rooms}`,
      `• Room Preference: ${formData.preference || 'Standard / Any Available'}`,
      `• Special Requests: ${formData.requests || 'None'}`,
      '',
      'Please confirm room availability and current tariff for these dates.',
      '',
      'Thank you.',
    ].join('\n');
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    if (!formData.phone.trim()) newErrors.phone = 'Mobile number is required.';
    if (!formData.checkin) newErrors.checkin = 'Check-in date is required.';
    if (!formData.checkout) newErrors.checkout = 'Check-out date is required.';
    if (!formData.agreed) newErrors.agreed = 'Please check the confirmation box to proceed.';

    if (formData.checkin && formData.checkout && formData.checkout <= formData.checkin) {
      newErrors.checkout = 'Check-out date must be after check-in date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = generateEnquiryText();
    navigator.clipboard
      .writeText(message)
      .then(() => {
        setCopied(true);
        setStatusMessage('Enquiry message copied to clipboard! You can now paste it into WhatsApp or SMS.');
        setTimeout(() => setCopied(false), 4000);
      })
      .catch(() => {
        setStatusMessage('Could not auto-copy. Please send directly via WhatsApp.');
      });
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = generateEnquiryText();
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918765000122?text=${encoded}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="form-card" noValidate style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--ref-border-gold)', borderRadius: '20px', padding: '36px 30px' }}>
      <div className="fields">
        <div className="field full">
          <label htmlFor="name" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            placeholder="e.g. Rahul Sharma"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>

        <div className="field">
          <label htmlFor="phone" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Mobile Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
          {errors.phone && <small className="error">{errors.phone}</small>}
        </div>

        <div className="field">
          <label htmlFor="email" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Email Address (Optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field">
          <label htmlFor="checkin" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Check-in Date *
          </label>
          <input
            id="checkin"
            name="checkin"
            type="date"
            min={minDate}
            value={formData.checkin}
            onChange={handleChange}
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
          {errors.checkin && <small className="error">{errors.checkin}</small>}
        </div>

        <div className="field">
          <label htmlFor="checkout" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Check-out Date *
          </label>
          <input
            id="checkout"
            name="checkout"
            type="date"
            min={formData.checkin || minDate}
            value={formData.checkout}
            onChange={handleChange}
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
          {errors.checkout && <small className="error">{errors.checkout}</small>}
        </div>

        <div className="field">
          <label htmlFor="adults" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Adults *
          </label>
          <input
            id="adults"
            name="adults"
            type="number"
            min="1"
            value={formData.adults}
            onChange={handleChange}
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field">
          <label htmlFor="children" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Children
          </label>
          <input
            id="children"
            name="children"
            type="number"
            min="0"
            value={formData.children}
            onChange={handleChange}
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field">
          <label htmlFor="rooms" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Number of Rooms *
          </label>
          <input
            id="rooms"
            name="rooms"
            type="number"
            min="1"
            value={formData.rooms}
            onChange={handleChange}
            required
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field">
          <label htmlFor="preference" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Room Preference
          </label>
          <input
            id="preference"
            name="preference"
            placeholder="e.g. Deluxe Double Room"
            value={formData.preference}
            onChange={handleChange}
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field full">
          <label htmlFor="requests" style={{ color: 'var(--ref-deep-navy)', fontWeight: 600 }}>
            Special Requests / Arrival Notes
          </label>
          <textarea
            id="requests"
            name="requests"
            rows={3}
            placeholder="e.g. Late night check-in, parking assistance, extra pillows"
            value={formData.requests}
            onChange={handleChange}
            style={{ borderRadius: '8px', border: '1px solid var(--ref-border-gold)' }}
          />
        </div>

        <div className="field full">
          <label style={{ fontSize: '13px', display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
              required
              style={{ marginTop: '3px' }}
            />
            <span>
              I understand that room availability and tariffs will be confirmed directly by the hotel staff. *
            </span>
          </label>
          {errors.agreed && <small className="error">{errors.agreed}</small>}
        </div>

        <div className="field full" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '10px' }}>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="ref-hero-btn-primary"
            style={{ flex: 1, minHeight: '48px', justifyContent: 'center', fontSize: '12px' }}
          >
            <MessageCircle size={16} />
            <span>Send via WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="ref-hero-btn-secondary"
            style={{
              flex: 1,
              minHeight: '48px',
              justifyContent: 'center',
              fontSize: '12px',
              color: 'var(--ref-deep-navy)',
              borderColor: 'var(--ref-deep-navy)',
            }}
          >
            {copied ? <Check size={16} color="green" /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Copy Enquiry'}</span>
          </button>
        </div>

        {statusMessage && (
          <div
            className="field full"
            style={{
              marginTop: '14px',
              padding: '12px 16px',
              borderRadius: '8px',
              backgroundColor: 'var(--ref-warm-ivory)',
              border: '1px solid var(--ref-border-gold)',
              fontSize: '13px',
              color: 'var(--ref-deep-navy)',
              fontWeight: 500,
            }}
          >
            {statusMessage}
          </div>
        )}
      </div>
    </form>
  );
}
