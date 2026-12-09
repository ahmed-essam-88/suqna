import { NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/store';
import { isAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json(await getOrders());
}

export async function PATCH(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { id, status } = await req.json();
  const orders = await getOrders();
  const order = orders.find((o) => o.id === id);
  if (!order) return NextResponse.json({ error: 'not found' }, { status: 404 });
  order.status = status;
  await saveOrders(orders, `admin: order ${id} -> ${status}`);
  return NextResponse.json({ ok: true, orders });
}
