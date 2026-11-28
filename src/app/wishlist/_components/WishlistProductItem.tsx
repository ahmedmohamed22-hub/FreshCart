
import Link from 'next/link';
import Image from 'next/image';
import AddBtn from '@/app/_components/AddBtn/AddBtn';
import type { WishlistProductType } from '@/api/types/wishlist.type';
import WishlistRemoveButton from './WishlistRemoveButton';

export default function WishlistProductItem({
  product,
}: {
  product: WishlistProductType;
}) {
  const productId = product.id || product._id;
  const available = product.quantity > 0;
  const categoryName = product.category?.name;

  return (
    <>
   
      <article className="hidden grid-cols-[minmax(0,1fr)_150px_110px_160px] items-center gap-4 border-b border-slate-100 bg-white px-5 py-3.5 last:border-b-0 sm:grid">
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href={`/productdetails/${productId}`}
            className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-white"
          >
            <Image
              src={product.imageCover}
              alt={product.title}
              fill
              sizes="56px"
              className="object-contain p-1.5"
            />
          </Link>
          <div className="min-w-0">
            <Link
              href={`/productdetails/${productId}`}
              className="line-clamp-2 text-sm font-medium text-slate-800 hover:text-primary"
            >
              {product.title}
            </Link>
            {categoryName && (
              <p className="mt-1 text-xs text-slate-400">{categoryName}</p>
            )}
          </div>
        </div>
        <div className="text-sm font-semibold text-slate-800">
          {(product.priceAfterDiscount ?? product.price).toLocaleString()} EGP
          {product.priceAfterDiscount && (
            <span className="ml-1 block text-xs font-normal text-slate-400 line-through">
              {product.price.toLocaleString()} EGP
            </span>
          )}
        </div>
        <span
          className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${available ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}
        >
          {available ? 'In Stock' : 'Out of Stock'}
        </span>
        <div className="flex items-center justify-end gap-2">
          {available ? (
            <AddBtn
              id={productId}
              text="Add to Cart"
              classes="inline-flex min-h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            />
          ) : (
            <button
              type="button"
              disabled
              className="min-h-9 cursor-not-allowed rounded-lg bg-slate-100 px-3 text-xs font-semibold text-slate-400"
            >
              Out of Stock
            </button>
          )}
          <WishlistRemoveButton productId={product._id} />
        </div>
      </article>

   
      <article className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm sm:hidden">
        <div className="flex items-center gap-3">
          <Link
            href={`/productdetails/${productId}`}
            className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-white"
          >
            <Image
              src={product.imageCover}
              alt={product.title}
              fill
              sizes="64px"
              className="object-contain p-1.5"
            />
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              href={`/productdetails/${productId}`}
              className="line-clamp-2 text-sm font-semibold leading-5 text-slate-800"
            >
              {product.title}
            </Link>
            {categoryName && (
              <p className="mt-1 truncate text-xs text-slate-400">
                {categoryName}
              </p>
            )}
          </div>
          <WishlistRemoveButton productId={product._id} />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div>
            <p className="text-sm font-bold text-slate-900">
              {(product.priceAfterDiscount ?? product.price).toLocaleString()}{' '}
              EGP
            </p>
            <span
              className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${available ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}
            >
              {available ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          {available ? (
            <AddBtn
              id={productId}
              text="Add to Cart"
              classes="inline-flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            />
          ) : (
            <button
              type="button"
              disabled
              className="min-h-9 flex-1 cursor-not-allowed rounded-lg bg-slate-100 px-3 text-xs font-semibold text-slate-400"
            >
              Out of Stock
            </button>
          )}
        </div>
      </article>
    </>
  );
}
