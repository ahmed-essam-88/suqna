import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'suqna-admin';
export const cookieName = 'suqna_admin';

export const adminToken = () =>
  createHash('sha256').update(`${ADMIN_PASSWORD}::suqna::v1`).digest('hex').slice(0, 40);

export async function isAdmin() {
  const jar = await cookies();
  return jar.get(cookieName)?.value === adminToken();
}
