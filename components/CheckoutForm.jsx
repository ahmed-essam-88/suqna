'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCart, cartTotal } from '@/lib/cart';

export default function CheckoutForm({ locale, d }) {
  const router = useRouter();
  const [items, setItems] = useState([]);
    const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => setItems(getCart()), []);
  const total = cartTotal(items);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!items.length) return setError(locale === 'ar' ? 'السلة فاضية.' : 'Your cart is empty.');
    setBusy(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, total }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'failed');
      localStorage.removeItem('suqna_cart');
      router.push(`/${locale}/order/${json.id}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="pdp" style={{ gridTemplateColumns: '1.2fr .8fr' }}>
      <div>
        <p className="notice" style={{ marginBottom: 18 }}>{d.checkout.demo}</p>
        {error ? <p className="err">{error}</p> : null}
        <button className="btn primary" disabled={busy} type="submit">{busy ? '…' : d.checkout.submit}</button>
      </div>
      <aside className="card" style={{ padding: 18, height: 'fit-content' }}>
        <h3 style={{ fontSize: 16, marginBottom: 10 }}>{d.checkout.payTitle}</h3>
        <p style={{ color: 'var(--ink-2)', fontSize: 14 }}>{d.checkout.payBody}</p>
        <p style={{ margin: '14px 0', fontSize: 22, fontWeight: 700, letterSpacing: '.02em' }} dir="ltr">01203151804</p>
        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
          {items.map((i) => (
            <div key={i.slug} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--ink-2)' }}>
              <span>{locale === 'ar' ? i.nameAr : i.name} × {i.qty}</span><span>{i.price * i.qty} EGP</span>
            </div>
          ))}
          <div className="total"><span>{d.cart.total}</span><span>{new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG').format(total)} EGP</span></div>
        </div>
      </aside>
    </form>
  );
}
