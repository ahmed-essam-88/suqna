import { NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const body = await req.json();
    const { customer = {}, items = [], total = 0 } = body;
    if (!customer.name || !customer.phone || !items.length) {
      return NextResponse.json({ error: 'missing customer or items' }, { status: 400 });
    }
    const orders = await getOrders();
    const id = `SQ-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
    const order = {
      id,
      createdAt: new Date().toISOString(),
      customer: {
        name: String(customer.name).slice(0, 120),
        phone: String(customer.phone).slice(0, 40),
        address: String(customer.address || '').slice(0, 300),
        city: String(customer.city || '').slice(0, 80),
        note: String(customer.note || '').slice(0, 300),
      },
      items: items.map((i) => ({ slug: i.slug, name: i.name, nameAr: i.nameAr, price: Number(i.price), qty: Number(i.qty) })),
      total: Number(total),
      reference: String(customer.ref || '').slice(0, 80),
      method: 'manual-transfer',
      status: 'pending',
    };
    orders.unshift(order);
    await saveOrders(orders, `order ${id}`);
    return NextResponse.json({ id, ok: true });
  } catch (err) {
    console.error('[orders]', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id');
  const orders = await getOrders();
  const found = id ? orders.find((o) => o.id === id) : null;
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(found);
}
