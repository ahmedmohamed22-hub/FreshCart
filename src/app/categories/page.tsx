import CollectionPage from '@/app/_components/CollectionPage/CollectionPage';
import { getAllCategories } from '@/api/services/routemisr.service';

export default async function CategoriesPage() {
  const categories = (await getAllCategories()) ?? [];
  return (
    <>
      {/* Shared collection component renders the category banner, image tiles, and empty state. */}
      <CollectionPage
        title="Shop by category"
        description="Browse every aisle and find the fresh essentials you need."
        items={categories}
        kind="category"
      />
    </>
  );
}
