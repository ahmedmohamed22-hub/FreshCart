'use client';

import { Share2, Zap } from 'lucide-react';
import AddBtn from '@/app/_components/AddBtn/AddBtn';
import WishlistToggle from '@/app/_components/ProductCard/WishlistToggle';

export default function ProductDetailActions({
  productId,
}: {
  productId: string;
}) {
  return (
    <div className="mt-6 space-y-3">
      {/* Primary cart action */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AddBtn
          id={productId}
          text="Add to Cart"
          classes="flex items-center justify-center min-h-12 w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white shadow-sm shadow-green-900/15 transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
        />
        <button
          type="button"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <Zap className="size-4 fill-current" />
          Buy Now
        </button>
      </div>

      {/* Wishlist */}
      <div className="flex gap-3">
        <WishlistToggle
          productId={productId}
          label="Add to Wishlist"
          className="min-h-12 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium shadow-sm hover:border-slate-300 hover:bg-slate-50"
        />
        <button
          type="button"
          aria-label="Share product"
          className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Share2 className="size-4" />
        </button>
      </div>
    </div>
  );
}
