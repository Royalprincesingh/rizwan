import { NextResponse } from 'next/server';
import { readCmsStore, writeCmsStore } from '@/lib/cmsServerStore';
import { BookingRecord } from '@/data/multiPropertyData';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = readCmsStore();
  return NextResponse.json(db.bookings);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Omit<BookingRecord, 'id' | 'referenceCode' | 'createdAt'>;
    if (!payload.propertyId || !payload.roomId || !payload.guestName || !payload.guestPhone) {
      return NextResponse.json({ error: 'Missing required booking fields' }, { status: 400 });
    }

    const db = readCmsStore();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const newBooking: BookingRecord = {
      ...payload,
      id: `bk-${Date.now()}`,
      referenceCode: `RWZ-2026-${rand}`,
      createdAt: new Date().toISOString(),
    };

    db.bookings = [newBooking, ...db.bookings];

    // Decrement available count safely if confirmed
    const prop = db.properties.find((p) => p.id === payload.propertyId);
    if (prop) {
      const room = prop.rooms.find((r) => r.id === payload.roomId);
      if (room && room.availableCount > 0) {
        room.availableCount = Math.max(0, room.availableCount - (payload.roomsCount || 1));
      }
    }

    // Sync Guest to Customer CRM
    const existingCust = db.customers.find(
      (c) => c.phone.replace(/\s+/g, '') === payload.guestPhone.replace(/\s+/g, '')
    );
    if (existingCust) {
      existingCust.totalBookings += 1;
      existingCust.totalSpent += payload.totalAmount;
      existingCust.lastStayDate = payload.checkin;
      existingCust.preferredPropertyId = payload.propertyId;
      if (payload.guestEmail) existingCust.email = payload.guestEmail;
    } else {
      db.customers.unshift({
        id: `cust-${Date.now()}`,
        name: payload.guestName,
        phone: payload.guestPhone,
        email: payload.guestEmail || '',
        city: 'Lucknow Guest',
        preferredPropertyId: payload.propertyId,
        totalBookings: 1,
        totalSpent: payload.totalAmount,
        lastStayDate: payload.checkin,
        notes: payload.specialRequests || 'Direct website booking guest',
      });
    }

    writeCmsStore(db);
    return NextResponse.json({ booking: newBooking, db });
  } catch {
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}
