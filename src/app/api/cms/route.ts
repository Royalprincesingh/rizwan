import { NextResponse } from 'next/server';
import { readCmsStore, writeCmsStore } from '@/lib/cmsServerStore';
import { CmsDatabase, initialCmsDatabase } from '@/data/multiPropertyData';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = readCmsStore();
  return NextResponse.json(db);
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as CmsDatabase;
    if (!body || !Array.isArray(body.properties)) {
      return NextResponse.json({ error: 'Invalid CMS payload' }, { status: 400 });
    }
    const saved = writeCmsStore(body);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: 'Unable to save CMS data' }, { status: 500 });
  }
}

export async function DELETE() {
  const reset = writeCmsStore(structuredClone(initialCmsDatabase));
  return NextResponse.json(reset);
}
