export interface FaqItem {
  q: string;
  a: string;
  category: 'Booking & Tariffs' | 'Check-in & Policies' | 'Amenities & Services' | 'Location & Transit';
}

export const faqs: [string, string][] = [
  [
    'What are the standard check-in and check-out timings at Hotel Riwaaz Inn?',
    'Standard check-in time is from 12:00 PM (Noon) onwards, and check-out time is until 11:00 AM. Early check-in or late check-out can be arranged subject to room availability upon prior coordination with our 24/7 front desk (+91 87650 00122).'
  ],
  [
    'What government identification documents are accepted at check-in?',
    'As per local hospitality regulations, all adult guests must present a valid physical or DigiLocker Government Photo ID at the time of check-in (Aadhaar Card, Driving License, Passport, or Voter ID). PAN cards are not accepted as valid proof of address.'
  ],
  [
    'How do I enquire about current room tariffs and direct booking discounts?',
    'We offer our best guaranteed rates directly without any third-party commissions. You can call our 24/7 front desk at +91 87650 00122 or send a WhatsApp enquiry. Our staff will immediately confirm available room categories, photos, and current seasonal tariffs.'
  ],
  [
    'Does Hotel Riwaaz Inn provide uninterrupted 24/7 power backup?',
    'Yes. We operate a dedicated on-site commercial diesel generator backup system. This ensures uninterrupted operation of room air conditioners, LED lighting, high-speed Wi-Fi, and electronic charging points round the clock.'
  ],
  [
    'What amenities are included in every guest room?',
    'Every room features an individually controlled split air conditioner, private attached tiled bathroom with continuous hot/cold geyser water, complimentary high-speed Wi-Fi, flat-screen LED TV with entertainment channels, sanitized white bed linens, fresh towels, and daily housekeeping.'
  ],
  [
    'Is parking available on the hotel premises for private vehicles and cabs?',
    'Yes, we provide complimentary on-site vehicular parking space directly on the hotel premises for private cars, two-wheelers, and guest cabs with round-the-clock security and easy highway ingress.'
  ],
  [
    'Do you have food and dining service available?',
    'Yes, we provide prompt in-room dining service featuring fresh, wholesome North Indian and authentic Awadhi preparations, breakfast options, snacks, and hot tea/coffee served right to your room.'
  ],
  [
    'Where is Hotel Riwaaz Inn located on Sitapur Road?',
    'Our address is Plot No. 45, Bhadhauli, Sitapur Road, Kamlabad, Mubarakpur, Lucknow (Pin: 226201), situated directly opposite BM Hospital. This prominent main-road landmark makes navigation seamless for local cabs, Ola, Uber, and autos.'
  ],
  [
    'How far is the hotel from Charbagh Railway Station and Lucknow Airport?',
    'Hotel Riwaaz Inn is approximately 12 km (25–35 minutes) from Lucknow Charbagh Railway Station via Sitapur Road, and approximately 25 km (45–55 minutes) from Chaudhary Charan Singh International Airport (LKO) via Shaheed Path.'
  ],
  [
    'Can I arrange day tours, sightseeing, or local taxi rentals through the front desk?',
    'Absolutely. Our 24/7 reception desk assists guests with trusted local taxi rentals, verified city guides, and customized itineraries to Lucknow’s historic Nawabi monuments including Bara Imambara, Rumi Darwaza, Chhota Imambara, and Hazratganj.'
  ],
  [
    'Do you accommodate corporate guests, medical companions, and wedding groups?',
    'Yes, we welcome business travellers, medical visitors attending BM Hospital, and families attending local wedding venues. Custom group tariffs and long-stay packages are available through direct coordination with hotel management.'
  ],
  [
    'What is your cancellation and date modification policy?',
    'Direct bookings benefit from flexible terms. If your travel plans change, please notify our front desk at least 24 hours prior to your scheduled check-in time to adjust or reschedule your stay without unexpected penalties.'
  ],
];
