import { FaRegStar } from 'react-icons/fa';
import { IoStarSharp } from 'react-icons/io5';
import Link from 'next/link';
import type { ProductType } from '@/api/types/product.type';
import AddBtn from '../AddBtn/AddBtn';
import ProductCardVisual from './ProductCardVisual';

const rating = [1, 2, 3, 4, 5];

export default function ProductCard({ product }: { product: ProductType }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition-shadow hover:shadow-lg">
      <ProductCardVisual product={product} />
      {/* Product metadata, star rating, current price, and add-to-cart action. */}
      <div className="p-4">
        <p className="mb-1 text-xs text-slate-500">{product.category?.name}</p>
        <Link
          href={`/productdetails/${product.id}`}
          className="line-clamp-1 font-semibold text-slate-900 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          {product.title}
        </Link>
        <div
          className="mt-2 flex items-center gap-1"
          aria-label={`Rated ${product.ratingsAverage ?? 0} out of 5`}
        >
          {rating.map((rate) =>
            rate <= (product.ratingsAverage ?? 0) ? (
              <IoStarSharp key={rate} className="text-amber-400" />
            ) : (
              <FaRegStar key={rate} className="text-amber-300" />
            ),
          )}
          <span className="ml-1 text-xs text-slate-500">
            {(product.ratingsAverage ?? 0).toFixed(1)} (
            {product.ratingsQuantity})
          </span>
        </div>
        {/* Discounted price i */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            {product.priceAfterDiscount ? (
              <>
                <span className="font-bold text-slate-900">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-xs text-slate-400 line-through">
                  {product.price}
                </span>
              </>
            ) : (
              <span className="font-bold text-slate-900">
                {product.price} EGP
              </span>
            )}
          </div>
          <AddBtn
            text="+"
            classes="flex size-10 items-center justify-center rounded-full bg-primary text-2xl text-white transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            id={product.id ?? product._id}
          />
        </div>
      </div>
    </article>
  );
}
