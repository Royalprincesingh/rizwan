export interface PropertyPhoto {
  id: string;
  src: string;
  caption: string;
  category: 'Exterior' | 'Rooms' | 'Interiors' | 'Bathroom' | 'Dining';
}

export interface RoomCategoryItem {
  id: string;
  propertyId: string;
  name: string;
  tagline: string;
  bedType: string;
  areaSqFt: number;
  capacity: string;
  maxAdults: number;
  basePrice: number;
  offerPrice: number;
  totalInventory: number;
  availableCount: number;
  image: string;
  badge?: string;
  features: string[];
  published?: boolean;
  blockedDates: string[]; // ISO YYYY-MM-DD dates closed for booking
}

export interface PropertyAmenity {
  id: string;
  name: string;
  category: 'Stay' | 'Connectivity' | 'Dining' | 'Safety' | 'Transport';
  description: string;
  enabled: boolean;
}

export interface PropertyReview {
  id: string;
  guestName: string;
  tripType: string;
  rating: number;
  date: string;
  comment: string;
  published?: boolean;
  source?: string;
}

export interface HotelProperty {
  id: string;
  slug: string;
  code: string; // e.g. "PROPERTY 01"
  brandName: string; // Common branding: "Hotel Riwaaz Inn"
  shortName: string; // e.g. "Hotel Riwaaz Inn - Location 01"
  locationLabel: string; // e.g. "Lucknow · Location 01"
  branchArea: string; // e.g. "Sitapur Road (Opp. BM Hospital)"
  address: string;
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  email: string;
  latitude: number;
  longitude: number;
  mapEmbedUrl: string;
  directionsUrl: string;
  checkInTime: string;
  checkOutTime: string;
  heroImage: string;
  accentTag: string;
  summary: string;
  startingPrice: number;
  ratingSummary: string;
  active: boolean;
  photos: PropertyPhoto[];
  rooms: RoomCategoryItem[];
  amenities: PropertyAmenity[];
  reviews: PropertyReview[];
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  discountPercent: number;
  applicablePropertyId: 'all' | string;
  active: boolean;
  validUntil: string;
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
  propertyId: string;
  propertyName: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  checkin: string;
  checkout: string;
  nights: number;
  adults: number;
  children: number;
  roomsCount: number;
  roomRatePerNight: number;
  discountAmount: number;
  taxesAmount: number;
  totalAmount: number;
  promoCode?: string;
  paymentMethod: 'Pay at Hotel' | 'UPI / Instant Deposit' | 'Corporate Billing';
  paymentStatus: 'Paid' | 'Pending at Hotel' | 'Partial Deposit';
  bookingStatus: 'Confirmed' | 'Checked-In' | 'Completed' | 'Cancelled';
  specialRequests?: string;
  createdAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  preferredPropertyId: string;
  totalBookings: number;
  totalSpent: number;
  lastStayDate: string;
  notes: string;
}

export interface WebsiteBrandContent {
  brandName: string;
  headerSubtitle: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  homepageBannerDesktop?: string;
  homepageBannerMobile?: string;
  bookingTitle: string;
  conceptBannerNote: string;
  commonEmail: string;
  centralSupportPhone: string;
}

export interface CmsDatabase {
  brandContent: WebsiteBrandContent;
  properties: HotelProperty[];
  offers: PromoOffer[];
  bookings: BookingRecord[];
  customers: CustomerRecord[];
}

export const initialCmsDatabase: CmsDatabase = {
  brandContent: {
    brandName: 'HOTEL RIWAAZ INN',
    headerSubtitle: 'LUCKNOW · MULTI-PROPERTY',
    heroEyebrow: 'Experience the',
    heroTitle: 'Riwaaz of Lucknow',
    heroSubtitle: 'Stay in Comfort & Elegance',
    homepageBannerDesktop: '/images/hero/riwaaz-luxury-room-hero.png',
    homepageBannerMobile: '',
    bookingTitle: 'Find Your Perfect Stay',
    conceptBannerNote:
      'Unified Hotel Riwaaz Inn brand & reservation engine — each Lucknow branch maintains independent rooms, live tariffs, availability, maps, and contact desk.',
    commonEmail: 'hotelriwaazinn@gmail.com',
    centralSupportPhone: '+91 87650 00122',
  },
  properties: [
    {
      id: 'prop-01',
      slug: 'location-01',
      code: 'PROPERTY 01',
      brandName: 'Hotel Riwaaz Inn',
      shortName: 'Hotel Riwaaz Inn - Location 01',
      locationLabel: 'Lucknow · Location 01',
      branchArea: 'Sitapur Road · Opp. BM Hospital',
      address:
        'Plot No. 45, Bhadhauli, Sitapur Rd, opposite BM Hospital, Kamlabad, Mubarakpur, Lucknow, Uttar Pradesh 226201',
      phone: '+91 87650 00122',
      secondaryPhone: '+91 91200 00575',
      whatsapp: '918765000122',
      email: 'sitapurroad@hotelriwaazinn.com',
      latitude: 26.9481507,
      longitude: 80.9284984,
      mapEmbedUrl: 'https://www.google.com/maps?q=26.9481507,80.9284984&hl=en&z=16&output=embed',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=26.9481507,80.9284984',
      checkInTime: '12:00 PM',
      checkOutTime: '11:00 AM',
      heroImage: '/images/properties/property-01-hero.jpg',
      accentTag: 'Main Highway & Family Transit Hub',
      summary:
        'Strategically located on Sitapur Road opposite BM Hospital with effortless highway connectivity, warm wood-finish AC rooms, 24×7 power backup, and dedicated family hospitality.',
      startingPrice: 1899,
      ratingSummary: '4.6 ★ Verified Guest Favourite',
      active: true,
      photos: [
        {
          id: 'p1-img-1',
          src: '/images/properties/property-01-hero.jpg',
          caption: 'Hotel Riwaaz Inn — Location 01 Evening Arrival',
          category: 'Exterior',
        },
        {
          id: 'p1-img-2',
          src: '/images/hotel/property-02.webp',
          caption: 'Sitapur Road Illuminated Facade',
          category: 'Exterior',
        },
        {
          id: 'p1-img-3',
          src: '/images/hotel/property-04.webp',
          caption: '24×7 Reception & Guest Desk — Location 01',
          category: 'Interiors',
        },
        {
          id: 'p1-img-4',
          src: '/images/hotel/property-07.webp',
          caption: 'Deluxe Double Room — Warm Wood Finish',
          category: 'Rooms',
        },
        {
          id: 'p1-img-5',
          src: '/images/hotel/property-03.webp',
          caption: 'Executive King Room with Ensuite Access',
          category: 'Rooms',
        },
        {
          id: 'p1-img-6',
          src: '/images/hotel/property-10.webp',
          caption: 'Hygienic Tiled Attached Bathroom',
          category: 'Bathroom',
        },
      ],
      rooms: [
        {
          id: 'p1-classic',
          propertyId: 'prop-01',
          name: 'Classic Comfort Double Room',
          tagline: 'Peaceful air-conditioned double room ideal for solo & transit travellers',
          bedType: 'Queen Double Bed',
          areaSqFt: 210,
          capacity: '2 Adults',
          maxAdults: 2,
          basePrice: 2299,
          offerPrice: 1899,
          totalInventory: 8,
          availableCount: 5,
          image: '/images/hotel/property-08.webp',
          badge: 'Best Value',
          features: ['Split AC', 'High-Speed Wi-Fi', 'LED TV', '24×7 Power Backup', 'Attached Geyser Bath'],
          blockedDates: [],
        },
        {
          id: 'p1-deluxe',
          propertyId: 'prop-01',
          name: 'Deluxe Wood-Finish Room',
          tagline: 'Signature wood-paneled room with plush white linens & work seating',
          bedType: 'King Double Bed',
          areaSqFt: 250,
          capacity: '2 Adults · 1 Child',
          maxAdults: 3,
          basePrice: 2899,
          offerPrice: 2399,
          totalInventory: 10,
          availableCount: 6,
          image: '/images/hotel/property-07.webp',
          badge: 'Most Popular',
          features: ['King Size Bed', 'Split AC', 'Free Wi-Fi', 'In-Room Dining', 'Work Desk', 'Daily Housekeeping'],
          blockedDates: [],
        },
        {
          id: 'p1-family',
          propertyId: 'prop-01',
          name: 'Executive Family Suite',
          tagline: 'Generous layout for families visiting Lucknow & Sitapur Road',
          bedType: 'King Bed + Lounge Seating',
          areaSqFt: 310,
          capacity: '3 Adults · 1 Child',
          maxAdults: 4,
          basePrice: 3599,
          offerPrice: 2999,
          totalInventory: 4,
          availableCount: 3,
          image: '/images/hotel/property-03.webp',
          badge: 'Family Choice',
          features: ['Spacious Family Layout', 'Split AC', 'Smart TV', 'Priority Room Service', 'On-Site Parking'],
          blockedDates: [],
        },
      ],
      amenities: [
        {
          id: 'p1-am-1',
          name: 'Air-Conditioned Rooms',
          category: 'Stay',
          description: 'Individually controlled split air conditioning in all rooms.',
          enabled: true,
        },
        {
          id: 'p1-am-2',
          name: 'Complimentary High-Speed Wi-Fi',
          category: 'Connectivity',
          description: 'Fast fiber internet across guest rooms and reception.',
          enabled: true,
        },
        {
          id: 'p1-am-3',
          name: '24×7 Commercial Power Backup',
          category: 'Safety',
          description: 'Uninterrupted generator backup for AC, lights, and charging.',
          enabled: true,
        },
        {
          id: 'p1-am-4',
          name: 'In-Room Fresh Food Service',
          category: 'Dining',
          description: 'Homestyle North Indian & Awadhi meals served to your room.',
          enabled: true,
        },
        {
          id: 'p1-am-5',
          name: 'Main Sitapur Road Parking',
          category: 'Transport',
          description: 'Convenient front-of-hotel parking opposite BM Hospital.',
          enabled: true,
        },
        {
          id: 'p1-am-6',
          name: 'CCTV & 24×7 Front Desk',
          category: 'Safety',
          description: 'Round-the-clock check-in support and security monitoring.',
          enabled: true,
        },
      ],
      reviews: [
        {
          id: 'p1-rev-1',
          guestName: 'Rajeev Verma',
          tripType: 'Family Stay · Location 01',
          rating: 5,
          date: 'November 2026',
          comment:
            'Very clean wood-finish rooms right opposite BM Hospital on Sitapur Road. Staff helped us at midnight check-in without any hassle.',
        },
        {
          id: 'p1-rev-2',
          guestName: 'Ankita Mishra',
          tripType: 'Medical & Family Visit · Location 01',
          rating: 5,
          date: 'October 2026',
          comment:
            'Safe environment for families, spotless linen, continuous hot water and prompt tea/food room service.',
        },
      ],
    },
    {
      id: 'prop-02',
      slug: 'location-02',
      code: 'PROPERTY 02',
      brandName: 'Hotel Riwaaz Inn',
      shortName: 'Hotel Riwaaz Inn - Location 02',
      locationLabel: 'Lucknow · Location 02',
      branchArea: 'Gomti Nagar · Corporate & Heritage Wing',
      address:
        'Vibhuti Khand, Gomti Nagar Business District, Lucknow, Uttar Pradesh 226010',
      phone: '+91 91200 00575',
      secondaryPhone: '+91 87650 00122',
      whatsapp: '919120000575',
      email: 'gomtinagar@hotelriwaazinn.com',
      latitude: 26.9496704,
      longitude: 81.0993938,
      mapEmbedUrl: 'https://www.google.com/maps?q=26.9496704,81.0993938&hl=en&z=16&output=embed',
      directionsUrl: 'https://www.google.com/maps/place/Hotel+Riwaaz+Inn/@26.9481507,80.648347,55266m/data=!3m1!1e3!4m10!1m2!2m1!1sHotel+Riwaaz+Inn!3m6!1s0x39995ff20022905f:0xcc0f84d9a8cbd7be!8m2!3d26.9496704!4d81.0993938!15sChBIb3RlbCBSaXdhYXogSW5uWhIiEGhvdGVsIHJpd2FheiBpbm6SAQVob3RlbJoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQydDRXVnBITlZoa01FNTFVak5rU0dFeGJGZFlNR3Q2WVZSS1EwNHpZeEFC4AEA-gEECAAQRg!16s%2Fg%2F11z_xfkkjv?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
      checkInTime: '12:00 PM',
      checkOutTime: '11:30 AM',
      heroImage: '/images/properties/property-02-hero.jpg',
      accentTag: 'Executive Business & Cultural Luxury',
      summary:
        'Designed for corporate executives, couples, and heritage travellers seeking refined Awadhi elegance, curated multi-cuisine dining, and serene courtyard arrivals.',
      startingPrice: 2499,
      ratingSummary: '4.8 ★ Premier Business Wing',
      active: true,
      photos: [
        {
          id: 'p2-img-1',
          src: '/images/properties/property-02-hero.jpg',
          caption: 'Hotel Riwaaz Inn — Location 02 Courtyard Facade',
          category: 'Exterior',
        },
        {
          id: 'p2-img-2',
          src: '/images/hero/riwaaz-luxury-room-hero.png',
          caption: 'Royal Awadhi Heritage Suite — Location 02',
          category: 'Rooms',
        },
        {
          id: 'p2-img-3',
          src: '/images/properties/property-02-room.jpg',
          caption: 'Premier Club King Room with Lounge',
          category: 'Rooms',
        },
        {
          id: 'p2-img-4',
          src: '/images/editorial/hero-reception-desktop.webp',
          caption: 'Grand Marble & Walnut Reception Lobby — Location 02',
          category: 'Interiors',
        },
        {
          id: 'p2-img-5',
          src: '/images/editorial/about-hotel.webp',
          caption: 'Signature Lounge & Guest Sitting Area',
          category: 'Interiors',
        },
      ],
      rooms: [
        {
          id: 'p2-executive',
          propertyId: 'prop-02',
          name: 'Premier Business King Room',
          tagline: 'Contemporary executive room with ergonomic workspace & high-speed Wi-Fi',
          bedType: 'Luxury King Bed',
          areaSqFt: 280,
          capacity: '2 Adults',
          maxAdults: 2,
          basePrice: 3099,
          offerPrice: 2499,
          totalInventory: 12,
          availableCount: 7,
          image: '/images/properties/property-02-room.jpg',
          badge: 'Corporate Pick',
          features: ['Ergonomic Work Desk', 'Smart TV', 'Express Laundry', 'High-Speed Wi-Fi', 'Tea/Coffee Maker'],
          blockedDates: [],
        },
        {
          id: 'p2-royal-suite',
          propertyId: 'prop-02',
          name: 'Royal Riwaaz Awadhi Suite',
          tagline: 'Signature luxury suite with window lounge armchair & curated heritage decor',
          bedType: 'Plush King Bed + Window Lounge',
          areaSqFt: 380,
          capacity: '2 Adults · 2 Children',
          maxAdults: 4,
          basePrice: 4499,
          offerPrice: 3699,
          totalInventory: 6,
          availableCount: 4,
          image: '/images/hero/riwaaz-luxury-room-hero.png',
          badge: 'Signature Suite',
          features: ['Window Lounge Seating', 'Complimentary Breakfast', 'Smart LED TV', 'Luxury Bath Amenities', 'Valet Parking'],
          blockedDates: [],
        },
        {
          id: 'p2-twin',
          propertyId: 'prop-02',
          name: 'Club Twin Corporate Room',
          tagline: 'Tailored twin/double comfort for business colleagues & event delegations',
          bedType: 'Twin / King Convertible',
          areaSqFt: 295,
          capacity: '2 Adults',
          maxAdults: 2,
          basePrice: 3399,
          offerPrice: 2799,
          totalInventory: 8,
          availableCount: 5,
          image: '/images/editorial/rooms-preview.webp',
          badge: 'Business Twin',
          features: ['Dual Workstations', 'High-Speed Wi-Fi', 'In-Room Dining', '24×7 Power Backup', 'Airport Cab Desk'],
          blockedDates: [],
        },
      ],
      amenities: [
        {
          id: 'p2-am-1',
          name: 'Signature Awadhi & Multi-Cuisine Dining',
          category: 'Dining',
          description: 'Curated Lucknowi kebabs, biryanis, and continental breakfast options.',
          enabled: true,
        },
        {
          id: 'p2-am-2',
          name: 'Dedicated Business Wi-Fi & Work Desks',
          category: 'Connectivity',
          description: 'Enterprise-grade Wi-Fi and quiet executive work zones.',
          enabled: true,
        },
        {
          id: 'p2-am-3',
          name: 'Secure Valet & Courtyard Parking',
          category: 'Transport',
          description: 'Gated private parking with 24×7 security assistance.',
          enabled: true,
        },
        {
          id: 'p2-am-4',
          name: 'Executive Concierge & City Tours',
          category: 'Stay',
          description: 'Airport/railway transfers and curated Lucknow heritage tours.',
          enabled: true,
        },
        {
          id: 'p2-am-5',
          name: '24×7 CCTV, Smart Locks & Power Backup',
          category: 'Safety',
          description: 'Complete peace of mind with uninterrupted power and security.',
          enabled: true,
        },
      ],
      reviews: [
        {
          id: 'p2-rev-1',
          guestName: 'Siddharth Malhotra',
          tripType: 'Corporate Travel · Location 02',
          rating: 5,
          date: 'November 2026',
          comment:
            'Stayed 3 nights in the Royal Riwaaz Suite. Looks exactly like a luxury boutique hotel — super quiet, fast Wi-Fi, and authentic Lucknowi hospitality.',
        },
        {
          id: 'p2-rev-2',
          guestName: 'Dr. Neha Kapoor',
          tripType: 'Conference Stay · Location 02',
          rating: 5,
          date: 'November 2026',
          comment:
            'Love that Hotel Riwaaz Inn lets us compare both Lucknow branches in one place. Location 02 was ideal for our Gomti Nagar meetings.',
        },
      ],
    },
  ],
  offers: [
    {
      id: 'off-1',
      code: 'RIWAAZ10',
      title: 'Direct Website Booking — Instant 10% Off',
      discountPercent: 10,
      applicablePropertyId: 'all',
      active: true,
      validUntil: '2027-03-31',
    },
    {
      id: 'off-2',
      code: 'AWADH15',
      title: 'Extended Stay (2+ Nights) — 15% Privilege',
      discountPercent: 15,
      applicablePropertyId: 'prop-02',
      active: true,
      validUntil: '2027-01-31',
    },
  ],
  bookings: [
    {
      id: 'bk-1001',
      referenceCode: 'RWZ-2026-8412',
      propertyId: 'prop-01',
      propertyName: 'Hotel Riwaaz Inn - Location 01',
      roomId: 'p1-deluxe',
      roomName: 'Deluxe Wood-Finish Room',
      guestName: 'Amitabh Srivastava',
      guestPhone: '+91 98390 11223',
      guestEmail: 'amitabh.s@example.com',
      checkin: '2026-11-28',
      checkout: '2026-11-30',
      nights: 2,
      adults: 2,
      children: 0,
      roomsCount: 1,
      roomRatePerNight: 2399,
      discountAmount: 480,
      taxesAmount: 518,
      totalAmount: 4836,
      promoCode: 'RIWAAZ10',
      paymentMethod: 'UPI / Instant Deposit',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      specialRequests: 'Early check-in around 11:00 AM if available',
      createdAt: '2026-11-27T14:20:00Z',
    },
    {
      id: 'bk-1002',
      referenceCode: 'RWZ-2026-8419',
      propertyId: 'prop-02',
      propertyName: 'Hotel Riwaaz Inn - Location 02',
      roomId: 'p2-royal-suite',
      roomName: 'Royal Riwaaz Awadhi Suite',
      guestName: 'Priya Nair',
      guestPhone: '+91 98112 44556',
      guestEmail: 'priya.nair@example.com',
      checkin: '2026-11-29',
      checkout: '2026-12-01',
      nights: 2,
      adults: 2,
      children: 1,
      roomsCount: 1,
      roomRatePerNight: 3699,
      discountAmount: 0,
      taxesAmount: 888,
      totalAmount: 8286,
      paymentMethod: 'Pay at Hotel',
      paymentStatus: 'Pending at Hotel',
      bookingStatus: 'Confirmed',
      specialRequests: 'Quiet high-floor room preferred',
      createdAt: '2026-11-27T18:05:00Z',
    },
  ],
  customers: [
    {
      id: 'cust-1',
      name: 'Amitabh Srivastava',
      phone: '+91 98390 11223',
      email: 'amitabh.s@example.com',
      city: 'Kanpur',
      preferredPropertyId: 'prop-01',
      totalBookings: 3,
      totalSpent: 13450,
      lastStayDate: '2026-11-28',
      notes: 'Regular family guest; prefers Deluxe Wood-Finish Room.',
    },
    {
      id: 'cust-2',
      name: 'Priya Nair',
      phone: '+91 98112 44556',
      email: 'priya.nair@example.com',
      city: 'New Delhi',
      preferredPropertyId: 'prop-02',
      totalBookings: 2,
      totalSpent: 16200,
      lastStayDate: '2026-11-29',
      notes: 'Corporate consultant; prefers high-speed Wi-Fi suite.',
    },
  ],
};
