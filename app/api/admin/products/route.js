import { NextResponse } from 'next/server';
import { getProducts, saveProducts } from '@/lib/store';
import { isAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const guard = async () => (await isAdmin() ? null : NextResponse.json({ error: 'unauthorized' }, { status: 401 }));

export async function GET() {
  const deny = await guard();
  if (deny) return deny;
  return NextResponse.json(await getProducts());
}

export async function POST(req) {
  const deny = await guard();
  if (deny) return deny;
  const body = await req.json();
  const products = await getProducts();
  if (body.product) {
    const p = body.product;
    const slug = (p.slug || p.en?.name || 'item').toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
    const idx = products.findIndex((x) => x.slug === (p.originalSlug || slug));
    const record = {
      id: slug,
      slug,
      en: { name: p.en.name, desc: p.en.desc },
      ar: { name: p.ar.name, desc: p.ar.desc },
      price: Number(p.price) || 0,
      category: p.category || 'home',
      stock: Number(p.stock) || 0,
      image: p.image || `/products/${products[0]?.slug || 'kilim-rug'}.svg`,
      featured: Boolean(p.featured),
    };
    if (idx >= 0) products[idx] = record;
    else products.push(record);
    await saveProducts(products, `admin: save ${slug}`);
    return NextResponse.json({ ok: true, products });
  }
  return NextResponse.json({ error: 'no product' }, { status: 400 });
}

export async function DELETE(req) {
  const deny = await guard();
  if (deny) return deny;
  const slug = new URL(req.url).searchParams.get('slug');
  const products = (await getProducts()).filter((p) => p.slug !== slug);
  await saveProducts(products, `admin: delete ${slug}`);
  return NextResponse.json({ ok: true, products });
}
