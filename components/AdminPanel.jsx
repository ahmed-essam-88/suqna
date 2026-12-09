'use client';
import { useEffect, useState } from 'react';

const blank = { slug: '', en: { name: '', desc: '' }, ar: { name: '', desc: '' }, price: 0, category: 'home', stock: 0, featured: false };

export default function AdminPanel({ d }) {
  const [authed, setAuthed] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [draft, setDraft] = useState(null);

  async function load() {
    const [p, o] = await Promise.all([fetch('/api/admin/products'), fetch('/api/admin/orders')]);
    if (p.status === 401) return setAuthed(false);
    setAuthed(true);
    setProducts(await p.json());
    setOrders(await o.json());
  }
  useEffect(() => { load(); }, []);

  async function login(e) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) return setError('Wrong email or password');
    setPassword('');
    setEmail('');
    load();
  }

  async function save(product) {
    const res = await fetch('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ product }) });
    const json = await res.json();
    if (json.products) setProducts(json.products);
    setDraft(null);
  }
  async function remove(slug) {
    const res = await fetch(`/api/admin/products?slug=${encodeURIComponent(slug)}`, { method: 'DELETE' });
    const json = await res.json();
    if (json.products) setProducts(json.products);
  }
  async function setStatus(id, status) {
    const res = await fetch('/api/admin/orders', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) });
    const json = await res.json();
    if (json.orders) setOrders(json.orders);
  }

  if (authed === null) return <p className="muted">…</p>;
  if (!authed) {
    return (
      <form onSubmit={login} style={{ maxWidth: 380 }}>
        <div className="field"><label>{d.admin.email}</label><input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="field"><label>{d.admin.password}</label><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {error ? <p className="err">{error}</p> : null}
        <button className="btn primary" type="submit">{d.admin.login}</button>
      </form>
    );
  }

  return (
    <div>
      <div className="tabs">
        <button aria-selected={tab === 'products'} onClick={() => setTab('products')}>{d.admin.products} ({products.length})</button>
        <button aria-selected={tab === 'orders'} onClick={() => setTab('orders')}>{d.admin.orders} ({orders.length})</button>
      </div>

      {tab === 'products' ? (
        <div>
          <button className="btn" onClick={() => setDraft({ ...blank, en: { ...blank.en }, ar: { ...blank.ar } })}>+ {d.admin.add}</button>
          <table className="admin-table" style={{ marginTop: 14 }}>
            <thead><tr><th>Slug</th><th>EN</th><th>AR</th><th>Price</th><th>Stock</th><th>Cat</th><th /></tr></thead>
            <tbody>
              {draft && !draft.slug ? (
                <tr>
                  <td><input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} placeholder="slug" /></td>
                  <td><input value={draft.en.name} onChange={(e) => setDraft({ ...draft, en: { ...draft.en, name: e.target.value } })} /></td>
                  <td><input dir="rtl" value={draft.ar.name} onChange={(e) => setDraft({ ...draft, ar: { ...draft.ar, name: e.target.value } })} /></td>
                  <td><input type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} /></td>
                  <td><input type="number" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} /></td>
                  <td>
                    <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                      {['home', 'kitchen', 'tech', 'care'].map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn" onClick={() => save(draft)}>{d.admin.save}</button>{' '}
                    <button className="btn ghost" onClick={() => setDraft(null)}>×</button>
                  </td>
                </tr>
              ) : null}
              {products.map((p) => (
                <tr key={p.slug}>
                  <td>{p.slug}</td>
                  <td>{p.en.name}</td>
                  <td dir="rtl">{p.ar.name}</td>
                  <td>{p.price}</td>
                  <td>{p.stock}</td>
                  <td>{p.category}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn" onClick={() => setDraft({ ...p, originalSlug: p.slug, en: { ...p.en }, ar: { ...p.ar } })}>{d.admin.save}…</button>{' '}
                    <button className="btn ghost" onClick={() => remove(p.slug)}>{d.admin.remove}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {draft && draft.slug ? (
            <div className="card" style={{ padding: 16, marginTop: 16 }}>
              <h3 style={{ fontSize: 15, marginBottom: 10 }}>{draft.slug}</h3>
              <div className="field"><label>EN description</label><textarea rows="2" value={draft.en.desc} onChange={(e) => setDraft({ ...draft, en: { ...draft.en, desc: e.target.value } })} /></div>
              <div className="field"><label>AR description</label><textarea rows="2" dir="rtl" value={draft.ar.desc} onChange={(e) => setDraft({ ...draft, ar: { ...draft.ar, desc: e.target.value } })} /></div>
              <button className="btn primary" onClick={() => save(draft)}>{d.admin.save}</button>
            </div>
          ) : null}
        </div>
      ) : (
        <table className="admin-table">
          <thead><tr><th>ID</th><th>{d.admin.customer}</th><th>Items</th><th>{d.admin.total}</th><th>{d.admin.ref}</th><th>{d.admin.status}</th></tr></thead>
          <tbody>
            {orders.length === 0 ? <tr><td colSpan="6" className="muted">No orders yet.</td></tr> : null}
            {orders.map((o) => (
              <tr key={o.id}>
                <td dir="ltr">{o.id}<div className="muted" style={{ fontSize: 11 }}>{new Date(o.createdAt).toLocaleString()}</div></td>
                <td>{o.customer.name}<div className="muted" style={{ fontSize: 12 }} dir="ltr">{o.customer.phone}</div><div className="muted" style={{ fontSize: 12 }}>{o.customer.address} {o.customer.city}</div></td>
                <td>{o.items.map((i) => `${i.slug} ×${i.qty}`).join(', ')}</td>
                <td>{o.total} EGP</td>
                <td dir="ltr">{o.reference || '—'}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                    <option value="pending">{d.order.pending}</option>
                    <option value="paid">{d.order.paid}</option>
                    <option value="fulfilled">{d.order.fulfilled}</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
