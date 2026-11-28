import Link from 'next/link';
import { Heart, PackageOpen } from 'lucide-react';
import { getWishlist } from '@/actions/wishlist.action';
import WishlistProductItem from './_components/WishlistProductItem';
import type { WishlistProductType } from '@/api/types/wishlist.type';

export default async function WishlistPage() {
  const response = await getWishlist();
  const products = (response?.data ?? []) as WishlistProductType[];

  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10 lg:py-12">
        {/* Breadcrumb  */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-700">Wishlist</span>
        </nav>
        <div className="mb-6 flex items-center justify-between gap-3 sm:mb-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 shadow-sm">
              <Heart className="size-5" fill="currentColor" />
            </span>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                My Wishlist
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                {products.length} {products.length === 1 ? 'item' : 'items'}{' '}
                saved
              </p>
            </div>
          </div>
          <Link
            href="/shop"
            className="shrink-0 text-xs font-semibold text-primary transition hover:text-primary-dark sm:text-sm"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Saved items  */}
        {products.length ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="hidden grid-cols-[minmax(0,1fr)_150px_110px_160px] items-center gap-4 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500 sm:grid">
              <span>Product</span>
              <span>Price</span>
              <span>Status</span>
              <span className="text-right">Actions</span>
            </div>
            <div className="space-y-3 p-3 sm:space-y-0 sm:p-0">
              {products.map((product) => (
                <WishlistProductItem key={product._id} product={product} />
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm sm:py-16">
            {/* Empty wishlist state  */}
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-50 text-primary">
              <PackageOpen className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Your wishlist is waiting
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {response?.message ??
                'Save products you love and they will show up here.'}
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            >
              <Heart className="size-4" />
              Explore products
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
