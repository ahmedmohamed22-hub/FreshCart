import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, PackageSearch } from 'lucide-react';
import type { BrandType } from '@/api/types/brand.type';
import type { CategoryType } from '@/api/types/category.type';
import type { SubcategoryType } from '@/api/types/subcategory.type';

type CollectionItem = CategoryType | BrandType | SubcategoryType;

export default function CollectionPage({
  title,
  description,
  items,
  kind,
}: {
  title: string;
  description: string;
  items: CollectionItem[];
  kind: 'category' | 'brand' | 'subcategory';
}) {
  return (
    <main className="min-h-[65vh] bg-white">
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        {/* Collection banner shows the page title  */}
        <div
          className={`mb-8 rounded-2xl px-6 py-7 text-white sm:px-9 sm:py-9 ${kind === 'brand' ? 'bg-linear-to-r from-violet-600 to-purple-500' : 'bg-primary'}`}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            FreshCart collection
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-green-50 sm:text-base">
            {description}
          </p>
        </div>

        {items.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((item) => (
              <Link
                href={
                  kind === 'category'
                    ? `/categories/${item._id}`
                    : kind === 'brand'
                      ? `/categories/brands/${item._id}`
                      : `/subcategories/${item._id}`
                }
                key={item._id}
                className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Brand/category image or a fallback icon */}
                <div className="relative mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-5">
                  {'image' in item && item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 20vw"
                      className="object-contain p-5 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <PackageSearch className="size-12 text-primary" />
                  )}
                </div>
                {/* Name and collection  */}
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-semibold text-slate-800">{item.name}</h2>
                  <ArrowRight className="size-4 shrink-0 text-primary transition group-hover:translate-x-1" />
                </div>
                <p className="mt-1 text-xs text-slate-500">Explore {kind}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center text-slate-500">
            {/* Empty state appears when the selected collection has no records. */}
            No {kind}s to show right now.
          </div>
        )}
      </section>
    </main>
  );
}
