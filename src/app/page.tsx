import FeaturedProducts from './_components/FeaturedProducts/FeaturedProducts';
import Slider from './_components/Slider/Slider';
import img1 from '../assets/imgs/slide.png';
import img2 from '../assets/imgs/slide2.jpg';
import img3 from '../assets/imgs/slide3.jpg';
import { lazy, Suspense } from 'react';
import Offers from './_components/Offers/Offers';
import NewsletterPanel from './_components/NewsletterPanel/NewsletterPanel';
import PerksStrip from './_components/PerksStrip/PerksStrip';
import Link from 'next/link';

const LazyHome = lazy(
  () => import('./_components/HomeCategories/HomeCategories'),
);

export default function Home() {
  return (
    <>
      {/* Hero slider  */}
      <div className="relative my-5 aspect-[1.75] w-full overflow-hidden rounded-2xl shadow-sm sm:aspect-[2.2] md:aspect-[2.5] lg:aspect-[2.7] xl:aspect-[2.9]">
        <Slider listOfImages={[img1.src, img2.src, img3.src]} />

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center gap-4 px-6 sm:px-10 lg:px-16">
          <h1 className="max-w-md text-3xl font-bold text-white sm:text-4xl">
            Fresh Products Delivered to your Door
          </h1>
          <p className="text-white">Get 20% off your first order</p>
          <div className="pointer-events-auto flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-green-700 sm:px-6 sm:text-base"
            >
              Shop Now
            </Link>
            <Link
              href="/shop?sort=popular"
              className="rounded-md border border-white/60 px-5 py-3 text-sm font-semibold text-white sm:px-6 sm:text-base"
            >
              View Deals
            </Link>
          </div>
        </div>
      </div>
      {/* Category  */}
      <Suspense>
        <LazyHome />
      </Suspense>

      <Offers />

      <FeaturedProducts />
      {/* Newsletter/support */}
      <NewsletterPanel />
      <PerksStrip />
    </>
  );
}
