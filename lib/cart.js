'use client';
export const KEY = 'suqna_cart';
export function getCart() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
export function setCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('suqna-cart'));
}
export function addToCart(item, qty = 1) {
  const items = getCart();
  const found = items.find((i) => i.slug === item.slug);
  if (found) found.qty += qty;
  else items.push({ ...item, qty });
  setCart(items);
}
export function removeFromCart(slug) {
  setCart(getCart().filter((i) => i.slug !== slug));
}
export function cartTotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
