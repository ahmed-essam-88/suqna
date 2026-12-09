import CartView from '@/components/CartView';
import { t } from '@/lib/i18n';

export default async function CartPage({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap" style={{ paddingTop: 34, paddingBottom: 60 }}>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', marginBottom: 18 }}>{d.cart.title}</h1>
      <CartView locale={locale} d={d} />
    </section>
  );
}
