import CollectionPage from '@/app/_components/CollectionPage/CollectionPage';
import { getAllSubcategories } from '@/api/services/routemisr.service';

export default async function SubcategoriesPage() {
  const subcategories = (await getAllSubcategories()) ?? [];
  return (
    <>
      <CollectionPage
        title="Browse subcategories"
        description="Explore focused departments across the FreshCart aisles."
        items={subcategories}
        kind="subcategory"
      />
    </>
  );
}
