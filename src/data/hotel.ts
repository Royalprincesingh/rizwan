export const hotel = {
  name: 'Hotel Riwaaz Inn', tagline: 'A stay to remember.', city: 'Lucknow', state: 'Uttar Pradesh', country: 'India',
  latitude: 26.9481507, longitude: 80.9284984,
  address: 'Plot No. 45, Bhadhauli, Sitapur Rd, opposite BM Hospital, Kamlabad, Mubarakpur, Lucknow, Uttar Pradesh 226201',
  phone: '+91 87650 00122', secondaryPhone: '+91 91200 00575', whatsapp: null, email: 'hotelriwaazinn@gmail.com', checkIn: null, checkOut: null,
  instagram: 'https://www.instagram.com/hotelriwaaz.inn/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=26.9481507,80.9284984',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=26.9481507,80.9284984'
} as const;

export const verification = {
  address: { verified: true, source: 'Google Maps listing supplied by client', checked: '2026-11-25' },
  instagram: { verified: true, source: 'Website link on Google Maps listing', checked: '2026-11-25' },
  phone: { verified: true, source: 'Exterior signage visible in multiple Google Maps owner photos', checked: '2026-11-25' },
  email: { verified: true, source: 'Hotel promotional graphic on Google Maps listing', checked: '2026-11-25' },
  hours: { verified: false }, rooms: { verified: false },
  amenities: { verified: true, source: 'Exterior and promotional signage: AC rooms, Wi-Fi, power backup and food', checked: '2026-11-25' }
};
