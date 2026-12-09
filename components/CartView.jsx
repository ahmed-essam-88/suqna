'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCart, removeFromCart, cartTotal } from '@/lib/cart';

export default function CartView({ locale, d }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => setItems(getCart());
    sync();
    setReady(true);
    window.addEventListener('suqna-cart', sync);
    return () => window.removeEventListener('suqna-cart', sync);
  }, []);
  const total = cartTotal(items);
  if (!ready) return <p className="muted">…</p>;
  if (!items.length) {
    return (
      <div>
        <p className="muted">{d.cart.empty}</p>
        <Link className="btn primary" href={`/${locale}/shop`} style={{ marginTop: 16 }}>{d.cart.continue}</Link>
      </div>
    );
  }
  return (
    <div>
      {items.map((i) => (
        <div className="cartrow" key={i.slug}>
          <img src={i.image} alt="" width="64" height="64" />
          <div className="grow">
            <Link href={`/${locale}/p/${i.slug}`}><strong>{locale === 'ar' ? i.nameAr : i.name}</strong></Link>
            <div className="muted" style={{ fontSize: 13 }}>{i.qty} × {i.price} EGP</div>
          </div>
          <button className="btn ghost" onClick={() => removeFromCart(i.slug)}>{d.cart.remove}</button>
        </div>
      ))}
      <div className="total"><span>{d.cart.total}</span><span>{new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG').format(total)} EGP</span></div>
      <div className="row">
        <Link className="btn primary" href={`/${locale}/checkout`}>{d.cart.checkout}</Link>
        <Link className="btn" href={`/${locale}/shop`}>{d.cart.continue}</Link>
      </div>
    </div>
  );
}
