import AdminPanel from '@/components/AdminPanel';
import { t } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export default async function Admin({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <section className="wrap" style={{ paddingTop: 34, paddingBottom: 70 }}>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)' }}>{d.admin.title}</h1>
      <p className="muted" style={{ marginBottom: 8 }}>{locale === 'ar' ? 'إدارة المنتجات والطلبات. أي تعديل بيتحفظ في ملفات البيانات في المستودع.' : 'Manage products and orders. Every change is written back to the data files in the repository.'}</p>
      <AdminPanel d={d} />
    </section>
  );
}
