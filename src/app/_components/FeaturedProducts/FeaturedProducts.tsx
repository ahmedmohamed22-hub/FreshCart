import { getAllProducts } from '@/api/services/routemisr.service';

import ProductCard from '../ProductCard/ProductCard';

export default async function FeaturedProducts() {
  const allProducts = await getAllProducts();
  return (
    <>
      <div className="w-[90%] mx-auto">
        {/* Section heading  */}
        <div className=" my-9">
          <div className="flex  items-center gap-2 ">
            <div className="rounded-md h-8 w-1.5 bg-linear-to-b from-primary to-primary-dark "></div>
            <h1 className="text-3xl font-bold ">
              Featured <span className="text-primary">Products</span>
            </h1>
          </div>
        </div>

        {/* Shared product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {allProducts?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
