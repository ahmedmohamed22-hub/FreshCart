import { getAllCategories } from '@/api/services/routemisr.service';
import Image from 'next/image';
import Link from 'next/link';

export default async function HomeCategories() {
  const allCategories = await getAllCategories();

  return (
    <div className="w-[90%] mx-auto my-8">
      {/* Section title  */}
      <div className="flex  items-center gap-2 mb-5">
        <div className="rounded-md h-8 w-1.5 bg-linear-to-b from-primary to-primary-dark "></div>
        <h1 className="text-3xl font-bold ">
          Shop By <span className="text-primary">Category</span>
        </h1>
      </div>
      {/* category tile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {allCategories?.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="group"
          >
            <div className="bg-white border border-gray-100 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg cursor-pointer text-center rounded-2xl p-4 flex items-center justify-center flex-col gap-3">
              <Image
                src={category.image}
                alt={category.name}
                width={500}
                height={500}
                className="size-20 rounded-full object-cover"
              />
              <div>
                <h2 className="text-center">{category.name}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
