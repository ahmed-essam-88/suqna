import { NextResponse } from 'next/server';
import { getOrders, saveOrders, findProduct } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const body = await req.json();
    const raw = Array.isArray(body.items) ? body.items.slice(0, 40) : [];
    const items = [];
    for (const i of raw) {
      const p = await findProduct(String(i.slug || ''));
      const qty = Math.max(1, Math.min(99, Math.floor(Number(i.qty) || 0)));
      if (!p || !qty) continue;
      items.push({ slug: p.slug, name: p.en.name, nameAr: p.ar.name, price: Number(p.price), qty });
    }
    if (!items.length) return NextResponse.json({ error: 'missing items' }, { status: 400 });
    const total = items.reduce((n, i) => n + i.price * i.qty, 0);
    const orders = await getOrders();
    const id = `SQ-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
    const order = {
      id,
      createdAt: new Date().toISOString(),
      items,
      total,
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
