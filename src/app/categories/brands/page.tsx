
import CollectionPage from '@/app/_components/CollectionPage/CollectionPage';
import { getAllBrands } from '@/api/services/routemisr.service';

export default async function BrandsPage() {
  const brands = (await getAllBrands()) ?? [];
  return (
    <>

      <CollectionPage title="Our brands" description="Shop trusted names and discover the brands you love." items={brands} kind="brand" />
    </>
  );
}
