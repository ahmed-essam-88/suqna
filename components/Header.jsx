import Link from 'next/link';
import { t } from '@/lib/i18n';

export default function Header({ locale }) {
  const d = t(locale);
  const other = locale === 'ar' ? 'en' : 'ar';
  return (
    <header className="header">
      <div className="header-in">
        <Link href={`/${locale}`} className="brand">SUQNA<span>.</span></Link>
        <nav>
          <Link href={`/${locale}/shop`}>{d.nav.shop}</Link>
          <Link href={`/${locale}/about`}>{d.nav.about}</Link>
          <Link href={`/${locale}/admin`}>{d.nav.admin}</Link>
        </nav>
        <span className="spacer" />
        <Link className="pill" href={`/${other}${''}`}>{other === 'ar' ? 'العربية' : 'English'}</Link>
        <Link className="pill" href={`/${locale}/cart`}>{d.nav.cart}</Link>
      </div>
    </header>
  );
}
