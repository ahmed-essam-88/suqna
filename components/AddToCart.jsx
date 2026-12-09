'use client';
import { useState } from 'react';
import { addToCart } from '@/lib/cart';

export default function AddToCart({ product, labels }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const disabled = product.stock <= 0;
  return (
    <div className="row">
      <label className="muted" style={{ fontSize: 13 }}>
        {labels.qty}
        <input
          type="number" min="1" max={Math.max(product.stock, 1)} value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          style={{ width: 70, marginInlineStart: 8, background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 10, color: 'var(--ink)', padding: '8px 10px' }}
        />
      </label>
      <button
        className="btn primary"
        disabled={disabled}
        onClick={() => {
          addToCart({ slug: product.slug, price: product.price, name: product.en.name, nameAr: product.ar.name, image: product.image }, qty);
          setAdded(true);
          setTimeout(() => setAdded(false), 1600);
        }}
      >
        {disabled ? labels.out : added ? labels.added : labels.add}
      </button>
    </div>
  );
}
