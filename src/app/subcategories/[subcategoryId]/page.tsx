import Link from 'next/link';
import { ChevronRight, PackageSearch } from 'lucide-react';
import { getSubcategoryById } from '@/api/services/routemisr.service';

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ subcategoryId: string }>;
}) {
  const { subcategoryId } = await params;
  const subcategory = await getSubcategoryById(subcategoryId);
  return (
    <main className="min-h-[65vh] bg-slate-50/70">
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Breadcrumb  */}
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/categories" className="hover:text-primary">
            Categories
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-slate-800">
            {subcategory?.name ?? 'Subcategory'}
          </span>
        </div>

        {/* Department introduction  */}
        <div className="rounded-3xl bg-white px-6 py-12 text-center shadow-sm">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-green-50 text-primary">
            <PackageSearch className="size-8" />
          </span>
          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {subcategory?.name ?? 'Subcategory not found'}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-slate-500">
            This department is part of the FreshCart catalog.
          </p>
          <Link
            href={`/shop?subcategory=${subcategoryId}`}
            className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark"
          >
            Browse products
          </Link>
        </div>
      </section>
    </main>
  );
}
