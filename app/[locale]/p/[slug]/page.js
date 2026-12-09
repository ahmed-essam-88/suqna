import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCart from '@/components/AddToCart';
import { getProducts } from '@/lib/store';
import { catName, money, t } from '@/lib/i18n';

export async function generateStaticParams() {
  const products = await getProducts();
  const locales = ['en', 'ar'];
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export default async function ProductPage({ params }) {
  const { locale, slug } = await params;
  const d = t(locale);
  const products = await getProducts();
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const local = p[locale] || p.en;
  return (
    <div className="wrap">
      <p style={{ paddingTop: 22 }}><Link className="muted" href={`/${locale}/shop`}>← {d.product.back}</Link></p>
      <div className="pdp">
        <div className="shot"><img src={p.image} alt={local.name} width="800" height="800" /></div>
        <div>
          <span className="tag">{catName(p.category, locale)}</span>
          <h1 style={{ marginTop: 12 }}>{local.name}</h1>
          <p className="price">{money(p.price, locale)}</p>
          <p className="desc">{local.desc}</p>
          <p style={{ marginTop: 14 }}>
            <span className="tag" style={{ borderColor: p.stock > 0 ? 'rgba(78,224,181,.5)' : 'var(--line)' }}>
              {p.stock > 0 ? `${d.product.stock} · ${p.stock}` : d.product.out}
            </span>
          </p>
          <AddToCart product={p} labels={d.product} />
          <p className="notice" style={{ marginTop: 22 }}>{d.checkout.intro}</p>
        </div>
      </div>
    </div>
  );
}
