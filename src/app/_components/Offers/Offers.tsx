import Link from 'next/link';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
// import { getAllCategories } from '@/api/services/routemisr.service';

export default async function Offers() {
  // const categories = (await getAllCategories()) ?? [];

  return (
    <section
      aria-label="Offers"
      className="mx-auto grid max-w-7xl gap-4 px-4 py-7 sm:grid-cols-2 sm:px-8 sm:py-10 lg:gap-6"
    >
      {/* Organic fruit offer links  */}
      <div className="group relative isolate min-h-64 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500 via-emerald-600 to-emerald-800 p-6 text-white shadow-md transition-shadow hover:shadow-lg sm:min-h-72 sm:p-8">
        <span
          aria-hidden="true"
          className="absolute -right-14 -top-20 -z-10 size-56 rounded-full bg-white/10"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-16 -left-12 -z-10 size-44 rounded-full bg-white/10"
        />
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-semibold sm:text-sm">
            <Flame className="size-4" />
            Deal of the Day
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Fresh Organic Fruits
          </h2>
          <p className="mt-2 text-sm text-white/90 sm:text-base">
            Get up to 40% off on selected organic fruits
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <strong className="text-3xl font-extrabold sm:text-4xl">
              40% OFF
            </strong>
            <span className="text-xs text-white/85 sm:text-sm">
              Use code: <b className="text-white">ORGANIC40</b>
            </span>
          </div>
          <Link href="/categories">
            <span className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition group-hover:gap-4">
              Shop Now <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>

      {/* Seasonal vegetable offer  */}
      <div className="group relative isolate min-h-64 overflow-hidden rounded-2xl bg-linear-to-br from-orange-400 via-orange-500 to-rose-500 p-6 text-white shadow-md transition-shadow hover:shadow-lg sm:min-h-72 sm:p-8">
        <span
          aria-hidden="true"
          className="absolute -right-14 -top-20 -z-10 size-56 rounded-full bg-white/10"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-16 -left-12 -z-10 size-44 rounded-full bg-white/10"
        />
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-semibold sm:text-sm">
            <Sparkles className="size-4" />
            New Arrivals
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Exotic Vegetables
          </h2>
          <p className="mt-2 text-sm text-white/90 sm:text-base">
            Discover our latest collection of premium vegetables
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <strong className="text-3xl font-extrabold sm:text-4xl">
              25% OFF
            </strong>
            <span className="text-xs text-white/85 sm:text-sm">
              Use code: <b className="text-white">FRESH25</b>
            </span>
          </div>
          <Link href="/categories">
            <span className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-orange-600 transition group-hover:gap-4">
              Explore Now <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
