import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ChevronRight, ShieldCheck, Star, Truck } from 'lucide-react';
import {
  getAllProducts,
  getProductsByCategory,
  getSingleProduct,
} from '@/api/services/routemisr.service';
import ProductCard from '@/app/_components/ProductCard/ProductCard';
import ProductGallery from './ProductGallery';
import ProductInformation from './ProductInformation';
import ProductDetailActions from './ProductDetailActions';

import ProductDetailsSkeleton from '../ProductDetailsSkeleton';

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getSingleProduct(id);
  if (!product) notFound();

  const categoryId = product.category?._id;
  const related = categoryId
    ? await getProductsByCategory(categoryId)
    : await getAllProducts();
  const recommendations = (related ?? [])
    .filter((item) => item._id !== product._id && item.id !== product.id)
    .slice(0, 4);
  const images = [product.imageCover, ...(product.images ?? [])].filter(
    (image, index, all) => Boolean(image) && all.indexOf(image) === index,
  );

  if (!product) {
    return <ProductDetailsSkeleton />;
  }
  return (
    <main className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8">
        {/* Breadcrumbs  */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:mb-7 sm:text-sm"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <Link href="/categories" className="hover:text-primary">
            Categories
          </Link>
          <ChevronRight className="size-4" />
          <Link
            href={`/categories/${categoryId}`}
            className="hover:text-primary"
          >
            {product.category?.name}
          </Link>
          <ChevronRight className="size-4" />
          <span className="max-w-[45vw] truncate text-slate-800 sm:max-w-none">
            {product.title}
          </span>
        </nav>

        <section className="grid gap-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:p-9">
          <div className="relative min-w-0">
            <ProductGallery images={images} title={product.title} />
          </div>

          {/* Purchase panel groups identity */}
          <div className="min-w-0 py-1 sm:py-2">
            {/* Brand and category chips link*/}
            <div className="flex flex-wrap items-center gap-2">
              {product.brand?._id && (
                <Link
                  href={`/categories/brands/${product.brand._id}`}
                  className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 transition hover:bg-green-100 sm:text-sm"
                >
                  {product.brand.name}
                </Link>
              )}
              {product.category?.name && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 sm:text-sm">
                  {product.category.name}
                </span>
              )}
            </div>

            {/* Product name and customer rating  */}
            <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[2.1rem]">
              {product.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="flex items-center gap-1 font-semibold text-slate-800">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {(product.ratingsAverage ?? 0).toFixed(1)}
              </span>
              <span className="text-slate-500">
                ({product.ratingsQuantity} reviews)
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span className="text-slate-500">{product.sold} sold</span>
            </div>

            {/* Price display  */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-slate-100 py-4">
              {product.priceAfterDiscount ? (
                <>
                  <span className="text-3xl font-bold tracking-tight text-slate-900">
                    {product.priceAfterDiscount}{' '}
                    <span className="text-base font-semibold">EGP</span>
                  </span>
                  <span className="text-base text-slate-400 line-through">
                    {product.price} EGP
                  </span>
                  <span className="rounded-md bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-600">
                    Save {product.price - product.priceAfterDiscount} EGP
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold tracking-tight text-slate-900">
                  {product.price}{' '}
                  <span className="text-base font-semibold">EGP</span>
                </span>
              )}
            </div>

            {/* Description and quantity */}
            <p className="mt-5 line-clamp-4 max-w-2xl leading-7 text-slate-600">
              {product.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
              <span
                className={`size-2.5 rounded-full ${product.quantity > 0 ? 'bg-green-500' : 'bg-red-500'}`}
              />
              <span
                className={
                  product.quantity > 0 ? 'text-green-700' : 'text-red-600'
                }
              >
                {product.quantity > 0 ? 'In stock' : 'Currently unavailable'}
              </span>
              {product.quantity > 0 && (
                <span className="text-slate-500">
                  · {product.quantity} available
                </span>
              )}
            </div>

            {/* Interactive buttons  */}
            <ProductDetailActions productId={product.id ?? product._id} />

            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 sm:text-sm">
                <Truck className="size-5 shrink-0 text-primary" />
                <span>Fast delivery to your door</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 sm:text-sm">
                <ShieldCheck className="size-5 shrink-0 text-primary" />
                <span>Freshness and quality guaranteed</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 sm:text-sm">
                <Check className="size-5 shrink-0 text-primary" />
                <span>Easy returns on eligible items</span>
              </div>
            </div>
          </div>
        </section>

        <ProductInformation product={product} />

        {/* Recommendations only render when related products exist */}
        {recommendations.length > 0 && (
          <section className="mt-12 pt-2 sm:mt-16">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  More from {product.category?.name}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  You may also like
                </h2>
              </div>
              {categoryId && (
                <Link
                  href={`/categories/${categoryId}`}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Shop category
                </Link>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {recommendations.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
