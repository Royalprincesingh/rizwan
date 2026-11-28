export interface Destination {
  name: string;
  kind: string;
  copy: string;
  query: string;
  image?: string;
  distance: string;
  driveTime: string;
  highlight: string;
  bestTime: string;
}

export const destinations: Destination[] = [
  {
    name: 'Bara Imambara',
    kind: 'Heritage',
    copy: 'An 18th-century architectural wonder built by Nawab Asaf-ud-Daula, celebrated worldwide for its gravity-defying unsupported vaulted hall and the legendary Bhool Bhulaiya labyrinth.',
    query: 'Bara Imambara Lucknow',
    image: '/images/destinations/bara-imambara.webp',
    distance: 'approx. 8.5 km from hotel',
    driveTime: '~18–22 mins via Sitapur Rd',
    highlight: 'Bhool Bhulaiya & Asfi Mosque',
    bestTime: 'Morning or late afternoon',
  },
  {
    name: 'Rumi Darwaza',
    kind: 'Architecture',
    copy: 'Lucknow’s iconic 60-foot monumental gateway, inspired by the Sublime Porte of Istanbul, featuring intricate Awadhi carvings and breathtaking evening amber floodlighting.',
    query: 'Rumi Darwaza Lucknow',
    image: '/images/destinations/rumi-darwaza.webp',
    distance: 'approx. 8.5 km from hotel',
    driveTime: '~18–22 mins via Sitapur Rd',
    highlight: 'Historic 60-ft Turkish Gateway',
    bestTime: 'Evening twilight & blue hour',
  },
  {
    name: 'Chhota Imambara',
    kind: 'Heritage',
    copy: 'Known as the "Palace of Lights", this ornate 19th-century masterpiece features a gilded golden dome, exquisite Belgian glass chandeliers, calligraphy, and tranquil reflecting pools.',
    query: 'Chota Imambara Lucknow',
    image: '/images/destinations/chhota-imambara.webp',
    distance: 'approx. 9.2 km from hotel',
    driveTime: '~20–25 mins via Sitapur Rd',
    highlight: 'Gilded Dome & Chandelier Hall',
    bestTime: 'Sunset & evening illumination',
  },
  {
    name: 'Hazratganj Promenade',
    kind: 'City Life & Shopping',
    copy: 'The Victorian-styled heritage heartbeat of Lucknow. Stroll under unified imperial streetlamps for flagship boutiques, colonial bookstores, Awadhi cuisine, and classic cafés.',
    query: 'Hazratganj Lucknow',
    image: '/images/editorial/about-hotel.webp',
    distance: 'approx. 11 km from hotel',
    driveTime: '~25–30 mins drive',
    highlight: 'Heritage Shopping & Awadhi Cafés',
    bestTime: 'Evenings (4:00 PM – 9:30 PM)',
  },
  {
    name: 'Chowk & Old City Bazaars',
    kind: 'Culture & Crafts',
    copy: 'The cultural soul of old Lucknow. Famous for authentic hand-embroidered Chikankari textiles, pure Ittar (perfumes), zardozi craftsmanship, and world-renowned Tunday Kebabs.',
    query: 'Chowk Lucknow',
    image: '/images/editorial/rooms-preview.webp',
    distance: 'approx. 8.8 km from hotel',
    driveTime: '~20–25 mins drive',
    highlight: 'Chikankari Bazaars & Street Food',
    bestTime: 'Afternoon & evening hours',
  },
  {
    name: 'Janeshwar Mishra Park',
    kind: 'Outdoors & Leisure',
    copy: 'One of Asia’s largest eco-parks spanning 376 acres, featuring expansive water bodies, jogging tracks, botanical gardens, and open-air lawns for peaceful family strolls.',
    query: 'Janeshwar Mishra Park Lucknow',
    image: '/images/editorial/gallery-preview.webp',
    distance: 'approx. 16 km from hotel',
    driveTime: '~35–40 mins drive',
    highlight: '376-Acre Eco Park & Lakes',
    bestTime: 'Early morning & sunset',
  },
];
