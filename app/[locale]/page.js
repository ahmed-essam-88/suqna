import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/store';
import { categories, catName, t } from '@/lib/i18n';

export default async function Home({ params }) {
  const { locale } = await params;
  const d = t(locale);
  const products = await getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <>
      <section className="hero wrap">
        <p className="kicker">{d.hero.kicker}</p>
        <h1>{d.hero.title}</h1>
        <p>{d.hero.sub}</p>
        <form className="searchbar" action={`/${locale}/shop`}>
          <input name="q" placeholder={d.search.placeholder} aria-label={d.search.label} />
          <button className="btn primary" type="submit">{d.search.button}</button>
        </form>
        <div className="cats">
          <Link href={`/${locale}/shop`} aria-current="true">{d.filters.all}</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/${locale}/shop?cat=${c.id}`}>{catName(c.id, locale)}</Link>
          ))}
        </div>
      </section>
      <section className="wrap">
        <h2 style={{ fontSize: 20, marginBottom: 4 }}>{locale === 'ar' ? 'مختار ليك' : 'Featured'}</h2>
        <div className="grid">{featured.map((p) => <ProductCard key={p.slug} p={p} locale={locale} />)}</div>
      </section>
    </>
  );
}
