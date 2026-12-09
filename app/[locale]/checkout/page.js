import CheckoutForm from '@/components/CheckoutForm';
import { t } from '@/lib/i18n';

export default async function CheckoutPage({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap">
      <div style={{ paddingTop: 34 }}>
        <h1 style={{ fontSize: 'clamp(26px,4vw,38px)' }}>{d.checkout.title}</h1>
        <p className="muted" style={{ marginBottom: 10 }}>{d.checkout.intro}</p>
      </div>
      <CheckoutForm locale={locale} d={d} />
    </section>
  );
}
