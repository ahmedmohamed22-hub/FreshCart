
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, PackageSearch } from 'lucide-react';
import { getCategoryById, getCategorySubcategories } from '@/api/services/routemisr.service';

export default async function CategoryDetailsPage({ params }: { params: Promise<{ categoryId: string }> }) {
  const { categoryId } = await params;
  const [category, subcategories] = await Promise.all([
    getCategoryById(categoryId),
    getCategorySubcategories(categoryId),
  ]);
  const children = subcategories ?? [];

  return (
    <main className="min-h-[65vh] bg-slate-50/70">
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Breadcrumb  */}
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500"><Link href="/categories" className="hover:text-primary">Categories</Link><ChevronRight className="size-4" /><span className="text-slate-800">{category?.name ?? 'Category'}</span></div>
        {/* Category  */}
        <div className="mb-9 flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          {category?.image ? <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-green-50"><Image src={category.image} alt={category.name} fill sizes="96px" className="object-contain p-3" /></div> : <div className="flex size-24 items-center justify-center rounded-2xl bg-green-50 text-primary"><PackageSearch className="size-10" /></div>}
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Explore aisle</p><h1 className="mt-1 text-3xl font-bold text-slate-900">{category?.name ?? 'Category'}</h1><p className="mt-1 text-slate-500">Choose a department to find what you need.</p></div>
        </div>
        {/* Heading  */}
        <h2 className="mb-5 text-xl font-bold text-slate-900">Subcategories</h2>
        {children.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{children.map((sub) => <Link key={sub._id} href={`/shop?subcategory=${sub._id}`} className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"><span className="flex size-11 items-center justify-center rounded-xl bg-green-50 text-primary"><PackageSearch className="size-5" /></span><h3 className="mt-4 font-semibold text-slate-800">{sub.name}</h3><p className="mt-1 text-sm text-slate-500">Browse products <span className="text-primary transition group-hover:ml-1">→</span></p></Link>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-500">No subcategories found for this aisle.</div>}
      </section>
    </main>
  );
}
