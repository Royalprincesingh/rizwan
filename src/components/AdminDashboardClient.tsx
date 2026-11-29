'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Tag,
  Trash2,
  Users,
  ClipboardList,
} from 'lucide-react';
import { useCms } from '@/context/CmsContext';
import { normalizeWhatsApp, indiaToday } from '@/lib/whatsappBooking.mjs';
import AdminImageUpload from './AdminImageUpload';
import WebsiteMediaManager from './WebsiteMediaManager';
import {
  HotelProperty,
  PropertyAmenity,
  PropertyPhoto,
  RoomCategoryItem,
} from '@/data/multiPropertyData';

type AdminTab =
  | 'properties'
  | 'rooms'
  | 'bookings'
  | 'pricing'
  | 'calendar'
  | 'customers'
  | 'gallery'
  | 'amenities'
  | 'reports'
  | 'content'
  | 'media';

const navItems: { id: AdminTab; label: string; Icon: React.ElementType }[] = [
  { id: 'properties', label: 'Property Management', Icon: Building2 },
  { id: 'rooms', label: 'Room Management', Icon: BedDouble },
  { id: 'bookings', label: 'Booking Management', Icon: ClipboardList },
  { id: 'pricing', label: 'Room Pricing & Offers', Icon: Tag },
  { id: 'calendar', label: 'Availability Calendar', Icon: CalendarDays },
  { id: 'customers', label: 'Customer Management', Icon: Users },
  { id: 'gallery', label: 'Photos & Gallery', Icon: ImageIcon },
  { id: 'media', label: 'Website Media Library', Icon: ImageIcon },
  { id: 'amenities', label: 'Amenities Management', Icon: Sparkles },
  { id: 'reports', label: 'Payments & Reports', Icon: BarChart3 },
  { id: 'content', label: 'Website Content Management', Icon: FileText },
];

export default function AdminDashboardClient() {
  const { db, saveDatabase, resetDatabase, isHydrated, cmsLoadFailed, cmsSaveError } = useCms();
  const [activeTab, setActiveTab] = useState<AdminTab>('properties');
  const [selectedPropId, setSelectedPropId] = useState<string>(
    db.properties[0]?.id || 'prop-01'
  );
  const [toast, setToast] = useState<string>('');
  const [bookingPropFilter, setBookingPropFilter] = useState<string>('all');

  // Quick Add Forms
  const [newPropBranch, setNewPropBranch] = useState('');
  const [newPropArea, setNewPropArea] = useState('');
  const [newPropAddress, setNewPropAddress] = useState('');
  const [newPropPhone, setNewPropPhone] = useState('+91 87650 00122');

  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomPrice, setNewRoomPrice] = useState('2299');
  const [newRoomInventory, setNewRoomInventory] = useState('6');

  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoTitle, setNewPromoTitle] = useState('');
  const [newPromoPercent, setNewPromoPercent] = useState('10');
  const [newPromoProp, setNewPromoProp] = useState('all');

  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState<PropertyPhoto['category']>('Rooms');

  const [newAmenityName, setNewAmenityName] = useState('');
  const [newAmenityDesc, setNewAmenityDesc] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const currentProperty: HotelProperty | undefined =
    db.properties.find((p) => p.id === selectedPropId) || db.properties[0];

  // Next 14 days for Availability Calendar
  const calendarDays = useMemo(() => {
    const start = new Date(indiaToday() + 'T00:00:00Z');
    return Array.from({ length: 14 }).map((_, idx) => {
      const d = new Date(start);
      d.setUTCDate(start.getUTCDate() + idx);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        timeZone: 'UTC',
      });
      return { iso, label };
    });
  }, []);

  // --- Handlers ---

  const handleUpdatePropertyField = async <K extends keyof HotelProperty>(
    propId: string,
    field: K,
    value: HotelProperty[K]
  ) => {
    const next = structuredClone(db);
    const target = next.properties.find((p) => p.id === propId);
    if (!target) return;
    target[field] = value;
    await saveDatabase(next);
    notify('Property updated & synced live.');
  };

  const handleAddThirdProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropBranch.trim() || !newPropArea.trim()) return;
    const next = structuredClone(db);
    const num = next.properties.length + 1;
    const padded = String(num).padStart(2, '0');
    const slug = `location-${padded}-${newPropBranch
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}`;
    const newId = `prop-${Date.now()}`;

    const createdProp: HotelProperty = {
      id: newId,
      slug,
      code: `PROPERTY ${padded}`,
      brandName: 'Hotel Riwaaz Inn',
      shortName: `Hotel Riwaaz Inn - ${newPropBranch.trim()}`,
      locationLabel: `Lucknow · ${newPropBranch.trim()}`,
      branchArea: newPropArea.trim(),
      address: newPropAddress.trim() || `${newPropArea.trim()}, Lucknow, Uttar Pradesh`,
      phone: newPropPhone.trim() || '+91 87650 00122',
      secondaryPhone: '+91 91200 00575',
      whatsapp: '',
      email: `${slug}@hotelriwaazinn.com`,
      latitude: 26.85,
      longitude: 80.95,
      mapEmbedUrl: 'https://www.google.com/maps?q=26.8500,80.9500&hl=en&z=14&output=embed',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=26.8500,80.9500',
      checkInTime: '12:00 PM',
      checkOutTime: '11:00 AM',
      heroImage: '/images/editorial/hero-reception-desktop.webp',
      accentTag: 'New Lucknow Branch',
      summary: `Welcome to ${newPropBranch.trim()} (${newPropArea.trim()}) — newest addition to the Hotel Riwaaz Inn collection in Lucknow.`,
      startingPrice: 2199,
      ratingSummary: 'New Property · Verified Standards',
      active: true,
      photos: [
        {
          id: `ph-${Date.now()}`,
          src: '/images/editorial/hero-reception-desktop.webp',
          caption: `Hotel Riwaaz Inn — ${newPropBranch.trim()} Lobby`,
          category: 'Interiors',
        },
      ],
      rooms: [
        {
          id: `rm-${Date.now()}`,
          propertyId: newId,
          name: 'Deluxe Executive Room',
          tagline: 'Fresh modern room with full Hotel Riwaaz Inn hospitality standards',
          bedType: 'King Double Bed',
          areaSqFt: 260,
          capacity: '2 Adults · 1 Child',
          maxAdults: 3,
          basePrice: 2699,
          offerPrice: 2199,
          totalInventory: 8,
          availableCount: 8,
          image: '/images/properties/property-02-room.jpg',
          badge: 'Launch Tariff',
          features: ['Split AC', 'High-Speed Wi-Fi', 'Smart TV', 'Attached Bath', '24×7 Backup'],
          blockedDates: [],
        },
      ],
      amenities: [
        {
          id: `am-${Date.now()}-1`,
          name: 'Air-Conditioned Rooms & High-Speed Wi-Fi',
          category: 'Stay',
          description: 'Modern climate-controlled comfort and fiber Wi-Fi.',
          enabled: true,
        },
        {
          id: `am-${Date.now()}-2`,
          name: '24×7 Front Desk & Security',
          category: 'Safety',
          description: 'Dedicated reception and CCTV guest safety.',
          enabled: true,
        },
      ],
      reviews: [
        {
          id: `rev-${Date.now()}`,
          guestName: 'Inaugural Guest Review',
          tripType: `Business Stay · ${newPropBranch.trim()}`,
          rating: 5,
          date: 'November 2026',
          comment: 'Brand new branch with the same trusted Hotel Riwaaz Inn warmth and cleanliness!',
        },
      ],
    };

    next.properties.push(createdProp);
    await saveDatabase(next);
    setSelectedPropId(newId);
    setNewPropBranch('');
    setNewPropArea('');
    setNewPropAddress('');
    notify(`Added ${createdProp.shortName}! Live on Homepage, Header & Booking System.`);
  };

  const handleAddRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProperty || !newRoomName.trim()) return;
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === currentProperty.id);
    if (!prop) return;

    const offer = Math.max(500, Number(newRoomPrice) || 2299);
    const inv = Math.max(1, Number(newRoomInventory) || 5);
    const newRoom: RoomCategoryItem = {
      id: `rm-${Date.now()}`,
      propertyId: prop.id,
      name: newRoomName.trim(),
      tagline: 'Thoughtfully appointed AC accommodation with attached private bath',
      bedType: 'King / Double Bed',
      areaSqFt: 250,
      capacity: '2 Adults',
      maxAdults: 2,
      basePrice: Math.round(offer * 1.2),
      offerPrice: offer,
      totalInventory: inv,
      availableCount: inv,
      image: '/images/hotel/property-07.webp',
      badge: 'New Room',
      features: ['Split AC', 'Free Wi-Fi', 'Smart TV', '24×7 Power Backup'],
      blockedDates: [],
    };
    prop.rooms.push(newRoom);
    prop.startingPrice = Math.min(...prop.rooms.map((r) => r.offerPrice));
    await saveDatabase(next);
    setNewRoomName('');
    notify(`Room "${newRoom.name}" added to ${prop.shortName}.`);
  };

  const handleDeleteRoom = async (roomId: string) => {
    if (!currentProperty) return;
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === currentProperty.id);
    if (!prop || prop.rooms.length <= 1) {
      notify('Each property must keep at least 1 room category.');
      return;
    }
    prop.rooms = prop.rooms.filter((r) => r.id !== roomId);
    prop.startingPrice = Math.min(...prop.rooms.map((r) => r.offerPrice));
    await saveDatabase(next);
    notify('Room removed.');
  };

  const handleRoomPriceOrAvailChange = async (
    propId: string,
    roomId: string,
    field: 'basePrice' | 'offerPrice' | 'availableCount' | 'totalInventory',
    val: number
  ) => {
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === propId);
    const room = prop?.rooms.find((r) => r.id === roomId);
    if (!prop || !room) return;
    room[field] = Math.max(0, val);
    prop.startingPrice = Math.min(...prop.rooms.map((r) => r.offerPrice));
    await saveDatabase(next);
    notify('Room pricing / inventory updated live.');
  };

  const handleToggleBlockedDate = async (roomId: string, isoDate: string) => {
    if (!currentProperty) return;
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === currentProperty.id);
    const room = prop?.rooms.find((r) => r.id === roomId);
    if (!room) return;
    if (room.blockedDates.includes(isoDate)) {
      room.blockedDates = room.blockedDates.filter((d) => d !== isoDate);
    } else {
      room.blockedDates.push(isoDate);
    }
    await saveDatabase(next);
    notify(`Updated availability on ${isoDate}.`);
  };

  const handleUpdateBookingStatus = async (
    bookingId: string,
    status: 'Confirmed' | 'Checked-In' | 'Completed' | 'Cancelled'
  ) => {
    const next = structuredClone(db);
    const bk = next.bookings.find((b) => b.id === bookingId);
    if (!bk) return;
    bk.bookingStatus = status;
    await saveDatabase(next);
    notify(`Booking ${bk.referenceCode} marked as ${status}.`);
  };

  const handleUpdatePaymentStatus = async (
    bookingId: string,
    pStatus: 'Paid' | 'Pending at Hotel' | 'Partial Deposit'
  ) => {
    const next = structuredClone(db);
    const bk = next.bookings.find((b) => b.id === bookingId);
    if (!bk) return;
    bk.paymentStatus = pStatus;
    await saveDatabase(next);
    notify(`Payment status updated for ${bk.referenceCode}.`);
  };

  const handleAddPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim() || !newPromoTitle.trim()) return;
    const next = structuredClone(db);
    next.offers.push({
      id: `off-${Date.now()}`,
      code: newPromoCode.trim().toUpperCase(),
      title: newPromoTitle.trim(),
      discountPercent: Math.min(60, Math.max(1, Number(newPromoPercent) || 10)),
      applicablePropertyId: newPromoProp,
      active: true,
      validUntil: '2027-12-31',
    });
    await saveDatabase(next);
    setNewPromoCode('');
    setNewPromoTitle('');
    notify('New promotional offer published!');
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProperty || !newPhotoUrl.trim()) return;
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === currentProperty.id);
    if (!prop) return;
    prop.photos.unshift({
      id: `ph-${Date.now()}`,
      src: newPhotoUrl.trim(),
      caption: newPhotoCaption.trim() || `${prop.shortName} Gallery`,
      category: newPhotoCategory,
    });
    await saveDatabase(next);
    setNewPhotoCaption('');
    notify('Photo added to property gallery.');
  };

  const handleAddAmenity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProperty || !newAmenityName.trim()) return;
    const next = structuredClone(db);
    const prop = next.properties.find((p) => p.id === currentProperty.id);
    if (!prop) return;
    const item: PropertyAmenity = {
      id: `am-${Date.now()}`,
      name: newAmenityName.trim(),
      category: 'Stay',
      description: newAmenityDesc.trim() || 'Available on-site for registered guests.',
      enabled: true,
    };
    prop.amenities.push(item);
    await saveDatabase(next);
    setNewAmenityName('');
    setNewAmenityDesc('');
    notify('Amenity added to property.');
  };

  // Reports calculations
  const reportStats = useMemo(() => {
    const activeBookings = db.bookings.filter((b) => b.bookingStatus !== 'Cancelled');
    const totalRevenue = activeBookings.reduce((s, b) => s + b.totalAmount, 0);
    const paidRevenue = activeBookings
      .filter((b) => b.paymentStatus === 'Paid')
      .reduce((s, b) => s + b.totalAmount, 0);

    const byProperty = db.properties.map((p) => {
      const pBookings = activeBookings.filter((b) => b.propertyId === p.id);
      const rev = pBookings.reduce((s, b) => s + b.totalAmount, 0);
      const totalInv = p.rooms.reduce((s, r) => s + r.totalInventory, 0);
      const avail = p.rooms.reduce((s, r) => s + r.availableCount, 0);
      return {
        property: p,
        bookingsCount: pBookings.length,
        revenue: rev,
        occupancyPct: totalInv > 0 ? Math.round(((totalInv - avail) / totalInv) * 100) : 0,
      };
    });

    return { totalRevenue, paidRevenue, totalBookings: activeBookings.length, byProperty };
  }, [db]);

  if(!isHydrated) return <p role="status">Loading admin data…</p>;
  if(cmsLoadFailed) return <p role="alert">Unable to load admin data. Please reload.</p>;
  return (
    <div className="mp-admin-shell">
      {/* Top Admin Header Bar */}
      <div className="mp-admin-topbar">
        <div className="shell mp-admin-topbar-inner">
          <div>
            <span className="mp-admin-badge">UNIFIED MULTI-PROPERTY CMS &amp; PMS</span>
            <h1>Hotel Riwaaz Inn &mdash; Central Admin Panel</h1>
            <p>
              Manage {db.properties.length} properties, separate inventories, live tariffs,
              bookings, and website content from one dashboard.
            </p>
          </div>

          <div className="mp-admin-topbar-actions">
            <Link href="/" className="mp-btn-gold">
              <ExternalLink size={15} />
              <span>View Live Website</span>
            </Link>
            <button type="button" className="mp-btn-outline light" onClick={async()=>{const res=await fetch('/api/admin/session',{method:'DELETE'});if(res.ok)window.location.reload();else notify('Sign out failed');}}>Sign out</button>
            <button
              type="button"
              onClick={async () => {
                if(!window.confirm('Reset all CMS data to defaults?'))return;
                try { await resetDatabase(); notify('Demo data restored to clean initial state.'); } catch { notify('Reset failed. No success was recorded.'); }
              }}
              className="mp-btn-outline light"
            >
              <RotateCcw size={14} />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>
      </div>

      {cmsSaveError && <div role="alert" style={{padding:'14px 20px',color:'#991b1b',background:'#fee2e2'}}>Unable to save: {cmsSaveError}. Check your admin session and server storage, then retry.</div>}
      {toast && (
        <div className="mp-admin-toast" role="status">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}

      <div className="shell mp-admin-layout">
        {/* Left Sidebar: All 10 Modules */}
        <aside className="mp-admin-sidebar" aria-label="Admin Modules">
          {navItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`mp-admin-nav-btn ${activeTab === id ? 'active' : ''}`}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        {/* Right Workspace Panel */}
        <div className="mp-admin-main">
          {/* Global Property Selector Bar for Property-Scoped Modules */}
          {['rooms', 'pricing', 'calendar', 'gallery', 'amenities'].includes(activeTab) && (
            <div className="mp-admin-prop-switcher">
              <span>Managing Property:</span>
              <div className="mp-property-tabs">
                {db.properties.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`mp-prop-tab ${selectedPropId === p.id ? 'active' : ''}`}
                    onClick={() => setSelectedPropId(p.id)}
                  >
                    {p.shortName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab==='media' && <>
            <div className="mp-admin-panel-card">
              <h2>Homepage Banner Management</h2>
              <p>Upload the exact photo used in the homepage hero. Desktop and mobile can have separate images. Mobile uses desktop when no separate mobile banner is set.</p>
              <div className="admin-banner-grid">
                {(['homepageBannerDesktop','homepageBannerMobile'] as const).map(field=>{
                  const mobile=field==='homepageBannerMobile';
                  const src=db.brandContent[field]||db.brandContent.homepageBannerDesktop||'/images/hero/riwaaz-luxury-room-hero.png';
                  return <div className="admin-banner-slot" key={field}>
                    <h3>{mobile?'Mobile banner':'Desktop banner'}</h3>
                    <img src={src} alt={mobile?'Mobile banner preview':'Desktop banner preview'} className={mobile?'admin-banner-mobile':'admin-banner-desktop'}/>
                    <p>{mobile?'Recommended: portrait 1080 × 1350':'Recommended: landscape 1920 × 1080'}</p>
                    <AdminImageUpload label={mobile?'Upload mobile banner':'Upload desktop banner'} onUploaded={async urls=>{
                      const next=structuredClone(db);next.brandContent[field]=urls[0];await saveDatabase(next);notify('Homepage banner updated.');
                    }}/>
                    {mobile&&db.brandContent.homepageBannerMobile&&<button type="button" className="mp-btn-outline" onClick={async()=>{const next=structuredClone(db);next.brandContent.homepageBannerMobile='';try{await saveDatabase(next);notify('Mobile now uses desktop banner.');}catch{notify('Unable to save banner.');}}}>Use desktop banner</button>}
                  </div>;
                })}
              </div>
            </div>
            <WebsiteMediaManager/>
          </>}
          {/* 1. PROPERTY MANAGEMENT (+ ADD 3RD HOTEL WITHOUT REBUILDING) */}
          {activeTab === 'properties' && (
            <div className="mp-admin-panel-card">
              <div className="mp-admin-section-head">
                <div>
                  <h2>1. Property Management ({db.properties.length} Hotels)</h2>
                  <p>
                    Manage Location 01 &amp; Location 02 independently, or launch a 3rd property
                    instantly without rebuilding the website.
                  </p>
                </div>
              </div>

              <div className="mp-admin-stack">
                {db.properties.map((prop) => (
                  <div key={prop.id} className="mp-admin-item-box">
                    <div className="mp-admin-item-head">
                      <div>
                        <span className="mp-inline-code-pill">{prop.code}</span>
                        <h3>{prop.shortName}</h3>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <Link
                          href={`/properties/${prop.slug}`}
                          className="mp-btn-outline"
                        >
                          Open Page &rarr;
                        </Link>
                        <label className="mp-toggle-label">
                          <input
                            type="checkbox"
                            checked={prop.active}
                            onChange={(e) =>
                              handleUpdatePropertyField(prop.id, 'active', e.target.checked)
                            }
                          />
                          <span>{prop.active ? 'Active on Site' : 'Hidden'}</span>
                        </label>
                      </div>
                    </div>

                    <div style={{display:'flex',gap:16,alignItems:'center',flexWrap:'wrap',margin:'12px 0'}}><img src={prop.heroImage} alt={prop.shortName} style={{width:160,height:95,objectFit:'cover',borderRadius:8}}/><AdminImageUpload label="Upload hotel / hero photo" onUploaded={async urls=>{await handleUpdatePropertyField(prop.id,'heroImage',urls[0]);}}/></div>
                    <div className="mp-admin-form-grid">
                      <label>
                        <span>Property Display Name</span>
                        <input
                          value={prop.shortName}
                          onChange={(e) =>
                            handleUpdatePropertyField(prop.id, 'shortName', e.target.value)
                          }
                        />
                      </label>
                      <label>
                        <span>Location Subtitle</span>
                        <input
                          value={prop.locationLabel}
                          onChange={(e) =>
                            handleUpdatePropertyField(prop.id, 'locationLabel', e.target.value)
                          }
                        />
                      </label>
                      <label>
                        <span>Branch Area / Landmark</span>
                        <input
                          value={prop.branchArea}
                          onChange={(e) =>
                            handleUpdatePropertyField(prop.id, 'branchArea', e.target.value)
                          }
                        />
                      </label>
                      <label>
                        <span>Direct Front Desk Phone</span>
                        <input
                          value={prop.phone}
                          onChange={(e) =>
                            handleUpdatePropertyField(prop.id, 'phone', e.target.value)
                          }
                        />
                      </label>
                      <label>
                        <span>Booking WhatsApp Number (with country code)</span>
                        <input type="tel" key={prop.whatsapp} defaultValue={prop.whatsapp} placeholder="919876543210" onBlur={(e) => {
                          const raw=e.target.value.trim(); const number=normalizeWhatsApp(raw);
                          if(raw&&!number){notify('Enter a valid WhatsApp number.');e.target.value=prop.whatsapp;return;}
                          if(number!==prop.whatsapp)void handleUpdatePropertyField(prop.id,'whatsapp',number);
                        }}/>
                      </label>
                      <label className="full">
                        <span>Physical Address</span>
                        <input
                          value={prop.address}
                          onChange={(e) =>
                            handleUpdatePropertyField(prop.id, 'address', e.target.value)
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add 3rd / Future Hotel Form */}
              <form onSubmit={handleAddThirdProperty} className="mp-admin-add-card">
                <h3>
                  <Plus size={18} /> Add New Hotel Property (e.g. Location 03 — Hazratganj / Airport)
                </h3>
                <p>
                  Adding a property here automatically adds it to the Homepage Split Hero, &ldquo;Our
                  Properties&rdquo; navigation dropdown, Booking System, and creates its own `/properties/[slug]` page!
                </p>
                <div className="mp-admin-form-grid">
                  <label>
                    <span>Location Label *</span>
                    <input
                      required
                      placeholder="e.g. Location 03"
                      value={newPropBranch}
                      onChange={(e) => setNewPropBranch(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Area / Neighbourhood *</span>
                    <input
                      required
                      placeholder="e.g. Hazratganj · Heritage District"
                      value={newPropArea}
                      onChange={(e) => setNewPropArea(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Direct Reception Phone</span>
                    <input
                      value={newPropPhone}
                      onChange={(e) => setNewPropPhone(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Full Street Address</span>
                    <input
                      placeholder="Full Lucknow address..."
                      value={newPropAddress}
                      onChange={(e) => setNewPropAddress(e.target.value)}
                    />
                  </label>
                </div>
                <button type="submit" className="mp-btn-gold" style={{ marginTop: '14px' }}>
                  <Plus size={16} /> Launch New Property Live
                </button>
              </form>
            </div>
          )}

          {/* 2. ROOM MANAGEMENT */}
          {activeTab === 'rooms' && currentProperty && (
            <div className="mp-admin-panel-card">
              <h2>2. Room Management &mdash; {currentProperty.shortName}</h2>
              <p>Each hotel manages its own room categories, occupancy, and inventory count.</p>

              <div className="mp-admin-stack">
                {currentProperty.rooms.map((room) => (
                  <div key={room.id} className="mp-admin-item-box">
                    <div className="mp-admin-item-head">
                      <div>
                        <strong>{room.name}</strong>
                        <small style={{ display: 'block', color: '#666' }}>
                          {room.bedType} &middot; {room.areaSqFt} sq.ft &middot; {room.capacity}
                        </small>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteRoom(room.id)}
                        className="mp-btn-danger-sm"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                    <div style={{display:'flex',gap:16,alignItems:'center',flexWrap:'wrap',margin:'12px 0'}}><img src={room.image} alt={room.name} style={{width:160,height:95,objectFit:'cover',borderRadius:8}}/><AdminImageUpload label="Replace room cover photo" onUploaded={async urls=>{const next=structuredClone(db);const target=next.properties.find(p=>p.id===currentProperty.id)?.rooms.find(r=>r.id===room.id);if(!target)throw Error('Room not found');target.image=urls[0];await saveDatabase(next);notify('Room photo updated.');}}/></div>
                    <div className="mp-admin-form-grid">
                      <label>
                        <span>Total Inventory</span>
                        <input
                          type="number"
                          value={room.totalInventory}
                          onChange={(e) =>
                            handleRoomPriceOrAvailChange(
                              currentProperty.id,
                              room.id,
                              'totalInventory',
                              Number(e.target.value)
                            )
                          }
                        />
                      </label>
                      <label>
                        <span>Currently Available</span>
                        <input
                          type="number"
                          value={room.availableCount}
                          onChange={(e) =>
                            handleRoomPriceOrAvailChange(
                              currentProperty.id,
                              room.id,
                              'availableCount',
                              Number(e.target.value)
                            )
                          }
                        />
                      </label>
                      <label>
                        <span>Offer Tariff (₹/night)</span>
                        <input
                          type="number"
                          value={room.offerPrice}
                          onChange={(e) =>
                            handleRoomPriceOrAvailChange(
                              currentProperty.id,
                              room.id,
                              'offerPrice',
                              Number(e.target.value)
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddRoom} className="mp-admin-add-card">
                <h3>
                  <Plus size={17} /> Add New Room Category to {currentProperty.shortName}
                </h3>
                <div className="mp-admin-form-grid">
                  <label>
                    <span>Room Category Name *</span>
                    <input
                      required
                      placeholder="e.g. Royal Heritage Club Suite"
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Nightly Tariff (₹)</span>
                    <input
                      type="number"
                      value={newRoomPrice}
                      onChange={(e) => setNewRoomPrice(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Total Rooms</span>
                    <input
                      type="number"
                      value={newRoomInventory}
                      onChange={(e) => setNewRoomInventory(e.target.value)}
                    />
                  </label>
                </div>
                <button type="submit" className="mp-btn-gold" style={{ marginTop: '12px' }}>
                  <Plus size={15} /> Add Room Category
                </button>
              </form>
            </div>
          )}

          {/* 3. BOOKING MANAGEMENT */}
          {activeTab === 'bookings' && (
            <div className="mp-admin-panel-card">
              <div className="mp-admin-section-head">
                <div>
                  <h2>3. Unified Booking Management ({db.bookings.length})</h2>
                  <p>Track and manage reservations across all Hotel Riwaaz Inn locations.</p>
                </div>
                <select
                  value={bookingPropFilter}
                  onChange={(e) => setBookingPropFilter(e.target.value)}
                  className="mp-admin-select"
                >
                  <option value="all">All Properties</option>
                  {db.properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mp-admin-stack">
                {db.bookings
                  .filter(
                    (b) => bookingPropFilter === 'all' || b.propertyId === bookingPropFilter
                  )
                  .map((bk) => (
                    <div key={bk.id} className="mp-admin-item-box">
                      <div className="mp-admin-item-head">
                        <div>
                          <span className="mp-inline-code-pill">{bk.referenceCode}</span>
                          <strong style={{ marginLeft: '10px' }}>{bk.guestName}</strong>
                          <small style={{ display: 'block', color: '#555', marginTop: '4px' }}>
                            {bk.propertyName} &bull; {bk.roomName} &times; {bk.roomsCount} &bull;{' '}
                            {bk.checkin} &rarr; {bk.checkout} ({bk.nights}N)
                          </small>
                          <small style={{ color: '#666' }}>
                            Phone: {bk.guestPhone} &bull; Total: ₹
                            {bk.totalAmount.toLocaleString('en-IN')} ({bk.paymentMethod})
                          </small>
                        </div>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <select
                            value={bk.bookingStatus}
                            onChange={(e) =>
                              handleUpdateBookingStatus(
                                bk.id,
                                e.target.value as
                                  | 'Confirmed'
                                  | 'Checked-In'
                                  | 'Completed'
                                  | 'Cancelled'
                              )
                            }
                            className="mp-admin-select"
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Checked-In">Checked-In</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>

                          <select
                            value={bk.paymentStatus}
                            onChange={(e) =>
                              handleUpdatePaymentStatus(
                                bk.id,
                                e.target.value as 'Paid' | 'Pending at Hotel' | 'Partial Deposit'
                              )
                            }
                            className="mp-admin-select"
                          >
                            <option value="Paid">Paid</option>
                            <option value="Pending at Hotel">Pending at Hotel</option>
                            <option value="Partial Deposit">Partial Deposit</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 4. ROOM PRICING & OFFERS */}
          {activeTab === 'pricing' && currentProperty && (
            <div className="mp-admin-panel-card">
              <h2>4. Room Pricing &amp; Promotional Offers</h2>
              <p>Adjust standard rack tariffs, website offer rates, and promo codes.</p>

              <div className="mp-admin-stack">
                {currentProperty.rooms.map((rm) => (
                  <div key={rm.id} className="mp-admin-item-box">
                    <strong>{rm.name}</strong>
                    <div className="mp-admin-form-grid" style={{ marginTop: '10px' }}>
                      <label>
                        <span>Rack / Base Tariff (₹)</span>
                        <input
                          type="number"
                          value={rm.basePrice}
                          onChange={(e) =>
                            handleRoomPriceOrAvailChange(
                              currentProperty.id,
                              rm.id,
                              'basePrice',
                              Number(e.target.value)
                            )
                          }
                        />
                      </label>
                      <label>
                        <span>Direct Website Offer Price (₹)</span>
                        <input
                          type="number"
                          value={rm.offerPrice}
                          onChange={(e) =>
                            handleRoomPriceOrAvailChange(
                              currentProperty.id,
                              rm.id,
                              'offerPrice',
                              Number(e.target.value)
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <h3 style={{ marginTop: '28px' }}>Active Promo Codes</h3>
              <div className="mp-admin-stack">
                {db.offers.map((off) => (
                  <div key={off.id} className="mp-admin-item-box">
                    <div className="mp-admin-item-head">
                      <div>
                        <span className="mp-inline-code-pill">{off.code}</span>
                        <strong style={{ marginLeft: '10px' }}>
                          {off.title} ({off.discountPercent}% OFF)
                        </strong>
                      </div>
                      <label className="mp-toggle-label">
                        <input
                          type="checkbox"
                          checked={off.active}
                          onChange={async (e) => {
                            const next = structuredClone(db);
                            const found = next.offers.find((o) => o.id === off.id);
                            if (found) found.active = e.target.checked;
                            await saveDatabase(next);
                          }}
                        />
                        <span>{off.active ? 'Active' : 'Paused'}</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddPromo} className="mp-admin-add-card">
                <h3>
                  <Plus size={16} /> Create Promo Offer
                </h3>
                <div className="mp-admin-form-grid">
                  <label>
                    <span>Promo Code *</span>
                    <input
                      required
                      placeholder="WINTER20"
                      value={newPromoCode}
                      onChange={(e) => setNewPromoCode(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Offer Title *</span>
                    <input
                      required
                      placeholder="Winter Lucknow Getaway Offer"
                      value={newPromoTitle}
                      onChange={(e) => setNewPromoTitle(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Discount %</span>
                    <input
                      type="number"
                      value={newPromoPercent}
                      onChange={(e) => setNewPromoPercent(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Applicable Property</span>
                    <select
                      value={newPromoProp}
                      onChange={(e) => setNewPromoProp(e.target.value)}
                    >
                      <option value="all">All Properties</option>
                      {db.properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortName}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button type="submit" className="mp-btn-gold" style={{ marginTop: '12px' }}>
                  Publish Promo Code
                </button>
              </form>
            </div>
          )}

          {/* 5. AVAILABILITY CALENDAR */}
          {activeTab === 'calendar' && currentProperty && (
            <div className="mp-admin-panel-card">
              <h2>5. Availability Calendar &mdash; {currentProperty.shortName}</h2>
              <p>
                Click any date cell below to toggle Open / Sold-Out block for a room category.
                Changes immediately sync with `/booking`.
              </p>

              <div className="mp-calendar-table-wrap">
                <table className="mp-calendar-table">
                  <thead>
                    <tr>
                      <th>Room Category</th>
                      {calendarDays.map((d) => (
                        <th key={d.iso}>{d.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentProperty.rooms.map((rm) => (
                      <tr key={rm.id}>
                        <td>
                          <strong>{rm.name}</strong>
                          <small style={{ display: 'block', color: '#666' }}>
                            {rm.availableCount}/{rm.totalInventory} open
                          </small>
                        </td>
                        {calendarDays.map((d) => {
                          const blocked = rm.blockedDates.includes(d.iso);
                          return (
                            <td key={d.iso}>
                              <button
                                type="button"
                                onClick={() => handleToggleBlockedDate(rm.id, d.iso)}
                                className={`mp-cal-cell ${blocked ? 'blocked' : 'open'}`}
                                title={blocked ? 'Click to reopen date' : 'Click to block date'}
                              >
                                {blocked ? 'Closed' : `${rm.availableCount}`}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. CUSTOMER MANAGEMENT */}
          {activeTab === 'customers' && (
            <div className="mp-admin-panel-card">
              <h2>6. Customer Management (Guest CRM — {db.customers.length})</h2>
              <p>Unified guest profiles automatically enriched whenever bookings are confirmed.</p>

              <div className="mp-admin-stack">
                {db.customers.map((cust) => {
                  const prefProp = db.properties.find((p) => p.id === cust.preferredPropertyId);
                  return (
                    <div key={cust.id} className="mp-admin-item-box">
                      <div className="mp-admin-item-head">
                        <div>
                          <strong>{cust.name}</strong>
                          <small style={{ display: 'block', color: '#555' }}>
                            {cust.phone} &middot; {cust.email || 'No email'} &middot; {cust.city}
                          </small>
                        </div>
                        <span className="mp-inline-code-pill">
                          {cust.totalBookings} Stays &bull; ₹
                          {cust.totalSpent.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <small style={{ color: '#666' }}>
                        Preferred Branch: <strong>{prefProp?.shortName || 'Any'}</strong> &middot;
                        Last Stay: {cust.lastStayDate} &middot; Notes: {cust.notes}
                      </small>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7. PHOTOS & GALLERY */}
          {activeTab === 'gallery' && currentProperty && (
            <div className="mp-admin-panel-card">
              <h2>7. Photos &amp; Gallery &mdash; {currentProperty.shortName}</h2>
              <p>Manage photographs for {currentProperty.shortName}. Upload actual property photos with the correct category. Existing concept and editorial placeholders are hidden on the public Gallery page; upload or replace them with genuine property photos here.</p>

              <div className="mp-admin-add-card">
                <h3>Upload photos to {currentProperty.shortName}</h3>
                <p>Choose the category and caption before uploading. New photos appear automatically at the top of this hotel's editorial gallery.</p>
                <div className="mp-admin-form-grid">
                  <label><span>Category</span><select value={newPhotoCategory} onChange={e=>setNewPhotoCategory(e.target.value as PropertyPhoto['category'])}>{['Exterior','Rooms','Interiors','Bathroom','Dining'].map(cat=><option key={cat} value={cat}>{cat==='Interiors'?'Reception & interiors':cat}</option>)}</select></label>
                  <label><span>Photo title (optional)</span><input value={newPhotoCaption} onChange={e=>setNewPhotoCaption(e.target.value)} maxLength={120} placeholder="e.g. Deluxe guest room"/></label>
                </div>
                <AdminImageUpload key={currentProperty.id} multiple label="Choose & upload photos" onUploaded={async urls=>{
                  const next=structuredClone(db);const prop=next.properties.find(p=>p.id===currentProperty.id);
                  if(!prop)throw Error('Hotel not found');
                  prop.photos.unshift(...urls.map((src,i)=>({id:'ph-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2,10),src,caption:(newPhotoCaption.trim()||newPhotoCategory)+(urls.length>1?' '+(i+1):''),category:newPhotoCategory})));
                  await saveDatabase(next);setNewPhotoCaption('');notify(urls.length+' photos uploaded.');
                }}/>
                <small>Layout, numbering and category counts update automatically. Only upload real photos of this location.</small>
              </div>
              <div className="mp-admin-photo-grid">
                {currentProperty.photos.map((ph) => (
                  <div key={ph.id} className="mp-admin-photo-card">
                    <img src={ph.src} alt={ph.caption} />
                    <div className="mp-admin-photo-meta">
                      <span>{ph.category}</span>
                      <strong>{ph.caption}</strong>
                      <label><span>Edit title</span><input key={ph.caption} defaultValue={ph.caption} maxLength={120} onBlur={async e=>{const value=e.currentTarget.value.trim();if(!value||value===ph.caption)return;const next=structuredClone(db);const photo=next.properties.find(p=>p.id===currentProperty.id)?.photos.find(p=>p.id===ph.id);if(!photo)return;photo.caption=value;try{await saveDatabase(next);notify('Photo title updated.');}catch{notify('Unable to update title.');}}}/></label>
                      <label><span>Category</span><select value={ph.category} onChange={async e=>{const next=structuredClone(db);const photo=next.properties.find(p=>p.id===currentProperty.id)?.photos.find(p=>p.id===ph.id);if(!photo)return;photo.category=e.target.value as PropertyPhoto['category'];try{await saveDatabase(next);notify('Category updated.');}catch{notify('Unable to update category.');}}}>{['Exterior','Rooms','Interiors','Bathroom','Dining'].map(cat=><option key={cat} value={cat}>{cat==='Interiors'?'Reception & interiors':cat}</option>)}</select></label>
                      <button type="button" className="mp-btn-outline" disabled={currentProperty.photos[0]?.id===ph.id} onClick={async()=>{const next=structuredClone(db);const prop=next.properties.find(p=>p.id===currentProperty.id);if(!prop)return;const index=prop.photos.findIndex(p=>p.id===ph.id);if(index<1)return;const [photo]=prop.photos.splice(index,1);prop.photos.unshift(photo);try{await saveDatabase(next);notify('Photo moved to the front.');}catch{notify('Unable to reorder photo.');}}}>Move to front</button>
                      <AdminImageUpload label="Replace photo" onUploaded={async urls=>{const next=structuredClone(db);const photo=next.properties.find(p=>p.id===currentProperty.id)?.photos.find(p=>p.id===ph.id);if(!photo)throw Error('Photo not found');photo.src=urls[0];await saveDatabase(next);notify('Photo replaced.');}}/>
                      <button
                        type="button"
                        onClick={async () => {
                          const next = structuredClone(db);
                          const prop = next.properties.find((p) => p.id === currentProperty.id);
                          if (!prop) return;
                          prop.photos = prop.photos.filter((x) => x.id !== ph.id);
                          await saveDatabase(next);
                          notify('Photo removed.');
                        }}
                        className="mp-btn-danger-sm"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddPhoto} className="mp-admin-add-card">
                <h3>
                  <Plus size={16} /> Add Photo by URL to {currentProperty.shortName}
                </h3>
                <div className="mp-admin-form-grid">
                  <label>
                    <span>Image Path / URL *</span>
                    <input
                      required
                      value={newPhotoUrl}
                      onChange={(e) => setNewPhotoUrl(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Photo Caption</span>
                    <input
                      placeholder="e.g. Evening Courtyard Arrival"
                      value={newPhotoCaption}
                      onChange={(e) => setNewPhotoCaption(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Category</span>
                    <select
                      value={newPhotoCategory}
                      onChange={(e) =>
                        setNewPhotoCategory(e.target.value as PropertyPhoto['category'])
                      }
                    >
                      <option value="Exterior">Exterior</option>
                      <option value="Rooms">Rooms</option>
                      <option value="Interiors">Interiors</option>
                      <option value="Bathroom">Bathroom</option>
                      <option value="Dining">Dining</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="mp-btn-gold" style={{ marginTop: '12px' }}>
                  Add Photo
                </button>
              </form>
            </div>
          )}

          {/* 8. AMENITIES MANAGEMENT */}
          {activeTab === 'amenities' && currentProperty && (
            <div className="mp-admin-panel-card">
              <h2>8. Amenities Management &mdash; {currentProperty.shortName}</h2>
              <p>Enable, disable, or add property-specific guest facilities.</p>

              <div className="mp-admin-stack">
                {currentProperty.amenities.map((am) => (
                  <div key={am.id} className="mp-admin-item-box">
                    <div className="mp-admin-item-head">
                      <div>
                        <strong>{am.name}</strong>
                        <small style={{ display: 'block', color: '#666' }}>{am.description}</small>
                      </div>
                      <label className="mp-toggle-label">
                        <input
                          type="checkbox"
                          checked={am.enabled}
                          onChange={async (e) => {
                            const next = structuredClone(db);
                            const prop = next.properties.find((p) => p.id === currentProperty.id);
                            const target = prop?.amenities.find((x) => x.id === am.id);
                            if (target) target.enabled = e.target.checked;
                            await saveDatabase(next);
                            notify('Amenity status updated.');
                          }}
                        />
                        <span>{am.enabled ? 'Enabled' : 'Hidden'}</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAmenity} className="mp-admin-add-card">
                <h3>
                  <Plus size={16} /> Add Amenity to {currentProperty.shortName}
                </h3>
                <div className="mp-admin-form-grid">
                  <label>
                    <span>Amenity Name *</span>
                    <input
                      required
                      placeholder="e.g. EV Charging Station"
                      value={newAmenityName}
                      onChange={(e) => setNewAmenityName(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Short Description</span>
                    <input
                      placeholder="Complimentary EV charging for staying guests"
                      value={newAmenityDesc}
                      onChange={(e) => setNewAmenityDesc(e.target.value)}
                    />
                  </label>
                </div>
                <button type="submit" className="mp-btn-gold" style={{ marginTop: '12px' }}>
                  Add Amenity
                </button>
              </form>
            </div>
          )}

          {/* 9. PAYMENTS & REPORTS */}
          {activeTab === 'reports' && (
            <div className="mp-admin-panel-card">
              <h2>9. Payments &amp; Multi-Property Revenue Reports</h2>
              <p>Consolidated brand performance alongside property-by-property breakdown.</p>

              <div className="mp-kpi-grid">
                <div className="mp-kpi-box">
                  <span>Total Brand Revenue</span>
                  <strong>₹{reportStats.totalRevenue.toLocaleString('en-IN')}</strong>
                </div>
                <div className="mp-kpi-box">
                  <span>Collected / Paid Online</span>
                  <strong>₹{reportStats.paidRevenue.toLocaleString('en-IN')}</strong>
                </div>
                <div className="mp-kpi-box">
                  <span>Active Confirmed Bookings</span>
                  <strong>{reportStats.totalBookings}</strong>
                </div>
              </div>

              <h3 style={{ marginTop: '26px' }}>Property-Wise Performance</h3>
              <div className="mp-admin-stack">
                {reportStats.byProperty.map((row) => (
                  <div key={row.property.id} className="mp-admin-item-box">
                    <div className="mp-admin-item-head">
                      <div>
                        <span className="mp-inline-code-pill">{row.property.code}</span>
                        <strong style={{ marginLeft: '10px' }}>{row.property.shortName}</strong>
                      </div>
                      <strong>₹{row.revenue.toLocaleString('en-IN')}</strong>
                    </div>
                    <small style={{ color: '#555' }}>
                      Bookings: {row.bookingsCount} &bull; Current Occupancy: {row.occupancyPct}%
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. WEBSITE CONTENT MANAGEMENT */}
          {activeTab === 'content' && (
            <div className="mp-admin-panel-card">
              <h2>10. Website Content Management</h2>
              <p>Edit common Hotel Riwaaz Inn brand headings, Split Hero text, and central phone.</p>

              <div className="mp-admin-form-grid">
                <label>
                  <span>Brand Title</span>
                  <input
                    value={db.brandContent.brandName}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.brandName = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label>
                  <span>Header Location Subtitle</span>
                  <input
                    value={db.brandContent.headerSubtitle}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.headerSubtitle = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label>
                  <span>Hero Eyebrow</span>
                  <input
                    value={db.brandContent.heroEyebrow}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.heroEyebrow = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label>
                  <span>Booking Bar Heading</span>
                  <input
                    value={db.brandContent.bookingTitle}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.bookingTitle = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label className="full">
                  <span>Split Hero Main Headline</span>
                  <input
                    value={db.brandContent.heroTitle}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.heroTitle = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label className="full">
                  <span>Split Hero Sub-Headline</span>
                  <input
                    value={db.brandContent.heroSubtitle}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.heroSubtitle = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
                <label>
                  <span>Central Reservation Phone</span>
                  <input
                    value={db.brandContent.centralSupportPhone}
                    onChange={async (e) => {
                      const next = structuredClone(db);
                      next.brandContent.centralSupportPhone = e.target.value;
                      await saveDatabase(next);
                    }}
                  />
                </label>
              </div>

              <div style={{ marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => notify('All website content changes are live!')}
                  className="mp-btn-gold"
                >
                  <Save size={15} /> Save &amp; Publish Content
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
