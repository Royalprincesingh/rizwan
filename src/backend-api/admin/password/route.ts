import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE,
  isAdmin,
  sameOrigin,
  changeAdminPassword,
  makeSession,
  sessionOptions,
  hasCustomPassword,
} from '@/lib/adminSession';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  return NextResponse.json({
    ok: true,
    hasCustomPassword: hasCustomPassword(),
  });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { currentPassword, newPassword, confirmPassword } = body;

    if (!currentPassword || typeof currentPassword !== 'string') {
      return NextResponse.json({ error: 'Current password is required.' }, { status: 400 });
    }

    if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 6) {
      return NextResponse.json(
        { error: 'New password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: 'New password and confirm password do not match.' },
        { status: 400 }
      );
    }

    const result = await changeAdminPassword(currentPassword, newPassword);
    if (!result.success) {
      return NextResponse.json({ error: result.error || 'Failed to update password.' }, { status: 400 });
    }

    const res = NextResponse.json({
      ok: true,
      message: 'Admin password updated successfully.',
    });

    // Re-issue updated session cookie
    res.cookies.set(ADMIN_COOKIE, makeSession(), sessionOptions);
    return res;
  } catch (err) {
    console.error('Password change error:', err);
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
