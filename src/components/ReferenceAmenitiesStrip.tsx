import { BedDouble, ConciergeBell, CarFront, ShieldCheck, MapPin } from 'lucide-react';

const amenities = [
  {
    icon: BedDouble,
    title: 'Luxury Rooms & Suites',
    copy: 'Spacious, stylish & restful stays',
  },
  {
    icon: ConciergeBell,
    title: 'Exquisite Dining',
    copy: 'Multi-cuisine & local Lucknowi flavors',
  },
  {
    icon: CarFront,
    title: 'Ample Parking',
    copy: 'Hassle-free & secure parking',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Stay',
    copy: '24×7 security & guest safety',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    copy: "Easy access to Lucknow's key attractions",
  },
];

export default function ReferenceAmenitiesStrip() {
  return (
    <div className="ref-amenities-section">
      <div className="ref-amenities-strip">
        {amenities.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="ref-amenity-col">
              <span className="ref-amenity-icon-frame" aria-hidden="true">
                <Icon size={32} className="ref-amenity-icon" strokeWidth={1.45} />
              </span>
              <span className="ref-amenity-text">
                <strong>{item.title}</strong>
                <small>{item.copy}</small>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
