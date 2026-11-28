'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, RotateCw } from 'lucide-react';
import type { ProductType } from '@/api/types/product.type';
import WishlistToggle from './WishlistToggle';

export default function ProductCardVisual({
  product,
}: {
  product: ProductType;
}) {
  const [rotated, setRotated] = useState(false);

  return (
    <div className="group relative aspect-square overflow-hidden bg-[#f8faf7] p-5">
      {/* The product image links to the detail route and keeps rotation state local to this visual. */}
      <Link
        href={`/productdetails/${product.id ?? product._id}`}
        aria-label={`View ${product.title}`}
        className="absolute inset-0 z-0"
      >
        <Image
          src={product.imageCover}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          alt={product.title}
          className={`object-contain p-5 transition-transform duration-300 ${rotated ? 'rotate-90' : 'group-hover:scale-[1.03]'}`}
        />
      </Link>

      {/* All product image actions */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-2 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <WishlistToggle productId={product._id} />
        <button
          type="button"
          aria-label={
            rotated ? 'Reset product image rotation' : 'Rotate product image'
          }
          aria-pressed={rotated}
          onClick={() => setRotated((value) => !value)}
          className=" flex size-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:rotate-45 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <RotateCw className="size-4 cursor-pointer " />
        </button>
        <Link
          href={`/productdetails/${product.id ?? product._id}`}
          aria-label={`View details for ${product.title}`}
          className="flex size-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Eye className="size-4" />
        </Link>
      </div>

      {/* Discount marker reflects the product's actual sale price. */}
      {typeof product.priceAfterDiscount === 'number' &&
        product.priceAfterDiscount > 0 &&
        product.priceAfterDiscount < product.price && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}
    </div>
  );
}
