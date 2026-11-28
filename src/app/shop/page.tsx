import Link from 'next/link';
import { ArrowUpDown, PackageOpen, Search } from 'lucide-react';
import {
  getAllBrands,
  getAllCategories,
  getAllProducts,
} from '@/api/services/routemisr.service';
import type { ProductType } from '@/api/types/product.type';
import ProductCard from '../_components/ProductCard/ProductCard';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const query = String(params.q ?? '')
    .trim()
    .toLowerCase();
  const categoryId = String(params.category ?? '');
  const brandId = String(params.brand ?? '');
  const sortBy = String(params.sort ?? 'latest');
  const [products, categories, brands] = await Promise.all([
    getAllProducts(),
    getAllCategories(),
    getAllBrands(),
  ]);
  const filtered = (products ?? [])
    .filter(
      (product: ProductType) =>
        (!query ||
          `${product.title} ${product.brand?.name} ${product.category?.name}`
            .toLowerCase()
            .includes(query)) &&
        (!categoryId || product.category?._id === categoryId) &&
        (!brandId || product.brand?._id === brandId),
    )
    .sort((left, right) => {
      if (sortBy === 'popular') return right.sold - left.sold;
      if (sortBy === 'price-asc') return left.price - right.price;
      if (sortBy === 'price-desc') return right.price - left.price;
      return (
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
      );
    });
  return (
    <main className="min-h-screen bg-white">
      {/* Store banner  */}
      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-green-100">
            FreshCart shop
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">All Products</h1>
          <p className="max-w-xl text-sm text-white/85">
            Find everyday essentials, new arrivals, and the brands you love.
          </p>
        </div>
      </section>
      {/* Filter bar  */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Shop our collection
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filtered.length} products{query ? ` matching “${query}”` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { label: 'All', href: '/shop', active: !categoryId && !brandId },
              ...(categories ?? []).map((category) => ({
                label: category.name,
                href: `/shop?category=${category._id}`,
                active: categoryId === category._id,
              })),
              ...(brands ?? []).map((brand) => ({
                label: brand.name,
                href: `/shop?brand=${brand._id}`,
                active: brandId === brand._id,
              })),
            ]
              .slice(0, 9)
              .map((filter) => (
                <Link
                  key={filter.href}
                  href={filter.href}
                  className={`rounded-full border px-3 py-2 ${filter.active ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary'}`}
                >
                  {filter.label}
                </Link>
              ))}
          </div>
          <div className="hidden items-center gap-3 text-sm md:flex">
            <ArrowUpDown className="size-4 text-slate-400" />
            <Link
              href="/shop?sort=latest"
              className={
                sortBy === 'latest'
                  ? 'font-semibold text-primary'
                  : 'text-slate-500 hover:text-primary'
              }
            >
              Latest
            </Link>
            <Link
              href="/shop?sort=popular"
              className={
                sortBy === 'popular'
                  ? 'font-semibold text-primary'
                  : 'text-slate-500 hover:text-primary'
              }
            >
              Popular
            </Link>
          </div>
        </div>
        {/* Render matching product cards or an empty-result */}
        {filtered.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 px-6 py-16 text-center">
            <PackageOpen className="mx-auto size-10 text-primary" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No products found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or browse the full collection.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white"
            >
              <Search className="size-4" />
              View all products
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
