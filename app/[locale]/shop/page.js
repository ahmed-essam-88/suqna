import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/store';
import { categories, catName, t } from '@/lib/i18n';

export default async function Shop({ params, searchParams }) {
  const { locale } = await params;
  const sp = await searchParams;
  const d = t(locale);
  const q = (sp.q || '').toString().trim().toLowerCase();
  const cat = (sp.cat || '').toString();
  const all = await getProducts();
  const list = all.filter((p) => {
    const inCat = !cat || p.category === cat;
    if (!inCat) return false;
    if (!q) return true;
    const hay = [p.en.name, p.ar.name, p.en.desc, p.ar.desc, catName(p.category, 'en'), catName(p.category, 'ar')].join(' ').toLowerCase();
    return hay.includes(q);
  });
  return (
    <section className="wrap">
      <div style={{ paddingTop: 34 }}>
        <h1 style={{ fontSize: 'clamp(26px,4vw,40px)' }}>{d.nav.shop}</h1>
        <form className="searchbar" action={`/${locale}/shop`}>
          <input name="q" defaultValue={sp.q || ''} placeholder={d.search.placeholder} aria-label={d.search.label} />
          {cat ? <input type="hidden" name="cat" value={cat} /> : null}
          <button className="btn primary" type="submit">{d.search.button}</button>
        </form>
        <div className="cats">
          <Link href={`/${locale}/shop`} aria-current={!cat}> {d.filters.all}</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/${locale}/shop?cat=${c.id}`} aria-current={cat === c.id}>{catName(c.id, locale)}</Link>
          ))}
        </div>
        <p className="muted" style={{ fontSize: 13 }}>{list.length} {d.filters.results}</p>
      </div>
      <div className="grid">
        {list.map((p) => <ProductCard key={p.slug} p={p} locale={locale} />)}
      </div>
    </section>
  );
}
