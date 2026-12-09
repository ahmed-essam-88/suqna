import { NextResponse } from 'next/server';
import { adminToken, checkCredentials, cookieName } from '@/lib/auth';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (!checkCredentials(body.email, body.password)) {
    return NextResponse.json({ error: 'wrong credentials' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(cookieName, adminToken(), { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 8 });
  return res;
}
