function BedLocationIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Headboard */}
      <path d="M5 17V10.5C5 9.4 5.9 8.5 7 8.5H25C26.1 8.5 27 9.4 27 10.5V17" />
      {/* Pillows */}
      <path d="M8.5 17V13.8C8.5 13.1 9.1 12.5 9.8 12.5H14.2C14.9 12.5 15.5 13.1 15.5 13.8V17" />
      <path d="M16.5 17V13.8C16.5 13.1 17.1 12.5 17.8 12.5H22.2C22.9 12.5 23.5 13.1 23.5 13.8V17" />
      {/* Mattress & Frame */}
      <rect x="3.5" y="17" width="25" height="5.5" rx="1.4" />
      {/* Legs */}
      <line x1="5" y1="22.5" x2="5" y2="25.5" />
      <line x1="27" y1="22.5" x2="27" y2="25.5" />
    </svg>
  );
}

function ClocheHospitalityIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Top Knob */}
      <path d="M13.8 8.5H18.2" />
      <line x1="16" y1="8.5" x2="16" y2="10.8" />
      {/* Dome */}
      <path d="M6.2 20.5C6.2 15.1 10.6 10.8 16 10.8C21.4 10.8 25.8 15.1 25.8 20.5" />
      {/* Platter Rim */}
      <line x1="4" y1="20.5" x2="28" y2="20.5" />
      <path d="M5.5 23.5H26.5" />
    </svg>
  );
}

function WifiComfortsIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.0"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 12.5C10.9 7.2 21.1 7.2 27.5 12.5" />
      <path d="M8.5 16.5C12.9 12.9 19.1 12.9 23.5 16.5" />
      <path d="M12.5 20.4C14.6 18.7 17.4 18.7 19.5 20.4" />
      <circle cx="16" cy="24.2" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DiningCupIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Steam lines */}
      <path d="M11.5 6.2C10.9 7.4 12.1 8.4 11.5 9.6" />
      <path d="M15.2 5.5C14.6 6.8 15.8 8.0 15.2 9.4" />
      <path d="M18.9 6.2C18.3 7.4 19.5 8.4 18.9 9.6" />
      {/* Cup body */}
      <path d="M7.5 13H22V17.5C22 21.1 19.1 24 15.5 24H14C10.4 24 7.5 21.1 7.5 17.5V13Z" />
      {/* Handle */}
      <path d="M22 14.5H24.2C25.7 14.5 26.8 15.6 26.8 17.1C26.8 18.6 25.7 19.7 24.2 19.7H21.6" />
      {/* Saucer */}
      <line x1="6.5" y1="26.5" x2="23.5" y2="26.5" />
    </svg>
  );
}

function ShieldSecureIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 4.8L6.5 8.5V15.4C6.5 21.5 10.6 26.2 16 28C21.4 26.2 25.5 21.5 25.5 15.4V8.5L16 4.8Z" />
      <polyline points="12.2 16.2 15 19 20.2 13.5" />
    </svg>
  );
}

const amenities = [
  {
    Icon: BedLocationIcon,
    title: 'Prime Location',
    copy: 'In the Heart of Lucknow',
  },
  {
    Icon: ClocheHospitalityIcon,
    title: 'Warm Hospitality',
    copy: 'Awadhi Care & Service',
  },
  {
    Icon: WifiComfortsIcon,
    title: 'Modern Comforts',
    copy: 'High-Speed Wi-Fi & More',
  },
  {
    Icon: DiningCupIcon,
    title: 'Delicious Dining',
    copy: 'Multi-Cuisine Options',
  },
  {
    Icon: ShieldSecureIcon,
    title: 'Safe & Secure Stay',
    copy: 'CCTV & 24×7 Assistance',
  },
];

export default function ReferenceAmenitiesStrip() {
  return (
    <section className="ref-amenities-section" aria-label="Hotel Key Highlights">
      <div className="ref-amenities-strip">
        {amenities.map((item, index) => {
          const { Icon } = item;
          return (
            <div key={index} className="ref-amenity-col">
              <span className="ref-amenity-icon-frame" aria-hidden="true">
                <Icon />
              </span>
              <span className="ref-amenity-text">
                <strong>{item.title}</strong>
                <small>{item.copy}</small>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
