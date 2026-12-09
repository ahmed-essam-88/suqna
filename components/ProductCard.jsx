import Link from 'next/link';
import { catName, money } from '@/lib/i18n';

export default function ProductCard({ p, locale }) {
  return (
    <Link href={`/${locale}/p/${p.slug}`} className="card pcard">
      <div className="shot"><img src={p.image} alt={p[locale]?.name || p.en.name} width="800" height="800" /></div>
      <div className="body">
        <span className="cat">{catName(p.category, locale)}</span>
        <h3>{p[locale]?.name || p.en.name}</h3>
        <span className="price">{money(p.price, locale)}</span>
      </div>
    </Link>
  );
}
