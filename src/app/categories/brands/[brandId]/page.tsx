import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Store } from 'lucide-react';
import { getBrandById } from '@/api/services/routemisr.service';

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  const { brandId } = await params;
  const brand = await getBrandById(brandId);
  return (
    <main className="min-h-[65vh] bg-slate-50/70">
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/categories/brands" className="hover:text-primary">
            Brands
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-slate-800">{brand?.name ?? 'Brand'}</span>
        </div>

        {/* Brand identity card shows the logo and a route to products from this brand. */}
        <div className="flex flex-col gap-6 rounded-3xl bg-white p-7 shadow-sm sm:flex-row sm:items-center">
          <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-50">
            {brand?.image ? (
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="112px"
                className="object-contain p-4"
              />
            ) : (
              <Store className="size-10 text-primary" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {brand?.name ?? 'Brand not found'}
            </h1>
            <p className="mt-2 text-slate-500">
              Explore products from {brand?.name ?? 'this brand'}.
            </p>
            <Link
              href={`/shop?brand=${brandId}`}
              className="mt-5 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark"
            >
              Browse brand products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
