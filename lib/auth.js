import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'hmada12hoka@gmail.com').trim().toLowerCase();
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
export const cookieName = 'suqna_admin';

export const adminToken = () =>
  createHash('sha256').update(`${ADMIN_EMAIL}::${ADMIN_PASSWORD}::suqna::v2`).digest('hex').slice(0, 40);

export function checkCredentials(email, password) {
  if (!ADMIN_PASSWORD) return false;
  const e = String(email || '').trim().toLowerCase();
  return e === ADMIN_EMAIL && String(password || '') === ADMIN_PASSWORD;
}

export async function isAdmin() {
  const jar = await cookies();
  return jar.get(cookieName)?.value === adminToken();
}
