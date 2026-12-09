import { t } from '@/lib/i18n';

export default async function About({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap" style={{ paddingTop: 40, paddingBottom: 70, maxWidth: 760 }}>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)' }}>{d.about.title}</h1>
      <p style={{ color: 'var(--ink-2)', marginTop: 14 }}>{d.about.p1}</p>
      <p style={{ color: 'var(--ink-2)', marginTop: 10 }}>{d.about.p2}</p>
      <div className="card" style={{ padding: 20, marginTop: 26 }}>
        <p className="muted" style={{ fontSize: 13 }}>{d.about.built}</p>
        <p style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }} dir="rtl" lang="ar">{d.fullName}</p>
        <p style={{ marginTop: 14 }} className="muted">{d.about.contact}</p>
        <p><a href="tel:01203151804" dir="ltr">01203151804</a> · <a href="https://wa.me/201203151804">WhatsApp</a> · <a href="mailto:hmada12hoka@gmail.com">hmada12hoka@gmail.com</a></p>
      </div>
    </section>
  );
}
