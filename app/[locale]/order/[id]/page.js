import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrders } from '@/lib/store';
import { money, t } from '@/lib/i18n';

export default async function OrderPage({ params }) {
  const { locale, id } = await params;
  const d = t(locale);
  const orders = await getOrders();
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const waText = `${d.order.waHello} ${order.id}\n${order.items.map((i) => `${locale === 'ar' ? i.nameAr || i.name : i.name} x ${i.qty}`).join(', ')}\n${d.order.waTotal}: ${order.total} EGP\n\n${d.order.waMine}:`;
  const waLink = `https://wa.me/201203151804?text=${encodeURIComponent(waText)}`;
  const status = { pending: d.order.pending, paid: d.order.paid, fulfilled: d.order.fulfilled }[order.status] || order.status;
  return (
    <section className="wrap" style={{ paddingTop: 40, paddingBottom: 70, maxWidth: 760 }}>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)' }}>{d.order.title}</h1>
      <p className="muted">{d.order.body}</p>
      <div className="card" style={{ padding: 20, marginTop: 20 }}>
        <p><span className="muted">{d.order.number}: </span><strong dir="ltr">{order.id}</strong></p>
        <p><span className="muted">{d.order.status}: </span>{status}</p>
        <div style={{ marginTop: 12 }}>
          {order.items.map((i) => (
            <div key={i.slug} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--ink-2)' }}>
              <span>{locale === 'ar' ? i.nameAr || i.name : i.name} × {i.qty}</span><span>{money(i.price * i.qty, locale)}</span>
            </div>
          ))}
        </div>
        <div className="total"><span>{d.cart.total}</span><span>{money(order.total, locale)}</span></div>
        <p className="notice">{d.checkout.payBody}</p>
        <p style={{ marginTop: 14, fontWeight: 700 }} dir="ltr">01203151804</p>
        <p style={{ marginTop: 14 }}><a className="btn primary" href={waLink} target="_blank" rel="noopener noreferrer">{d.order.waBtn}</a></p>
      </div>
      <p style={{ marginTop: 18 }} className="muted">{d.order.contact}</p>
      <Link className="btn" href={`/${locale}/shop`} style={{ marginTop: 18 }}>{d.cart.continue}</Link>
    </section>
  );
}
