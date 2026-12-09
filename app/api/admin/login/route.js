import { NextResponse } from 'next/server';
import { ADMIN_PASSWORD, adminToken, cookieName } from '@/lib/auth';

export async function POST(req) {
  const { password } = await req.json();
  if (!password || password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'wrong password' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(cookieName, adminToken(), { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 8 });
  return res;
}
