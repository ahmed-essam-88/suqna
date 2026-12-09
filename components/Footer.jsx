import Link from 'next/link';
import { t } from '@/lib/i18n';

export default function Footer({ locale }) {
  const d = t(locale);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <p className="name" dir="rtl" lang="ar">{d.fullName}</p>
            <p>{d.footer.rights} · {new Date().getFullYear()}</p>
            <p className="muted">{d.footer.made}</p>
          </div>
          <div>
            <p>{d.about.contact}</p>
            <p><a href="tel:01203151804">01203151804</a></p>
            <p><a href="https://wa.me/201203151804">WhatsApp</a></p>
          </div>
          <div>
            <p><Link href={`/${locale}/shop`}>{d.nav.shop}</Link></p>
            <p><Link href={`/${locale}/about`}>{d.nav.about}</Link></p>
            <p><Link href={`/${locale}/admin`}>{d.nav.admin}</Link></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
