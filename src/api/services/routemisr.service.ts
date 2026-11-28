import { ROUTE_API_V1 } from '@/lib/api';
import type { BrandType } from '../types/brand.type';
import type { CategoryType } from '../types/category.type';
import type { ProductType } from '../types/product.type';
import type { SubcategoryType } from '../types/subcategory.type';

export async function getCategoryById(
  id: string,
): Promise<CategoryType | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/categories/${id}`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as CategoryType;
  } catch {
    return undefined;
  }
}

export async function getSubcategoryById(
  id: string,
): Promise<SubcategoryType | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/subcategories/${id}`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as SubcategoryType;
  } catch {
    return undefined;
  }
}

export async function getBrandById(id: string): Promise<BrandType | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/brands/${id}`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as BrandType;
  } catch {
    return undefined;
  }
}

export async function getAllProducts(): Promise<ProductType[] | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/products?limit=50`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as ProductType[];
  } catch {
    return undefined;
  }
}

export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/products/${id}`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as ProductType;
  } catch {
    return undefined;
  }
}

export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/categories`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as CategoryType[];
  } catch {
    return undefined;
  }
}

export async function getAllBrands(): Promise<BrandType[] | undefined> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/brands`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as BrandType[];
  } catch {
    return undefined;
  }
}

export async function getCategorySubcategories(
  categoryId: string,
): Promise<SubcategoryType[] | undefined> {
  try {
    const response = await fetch(
      `${ROUTE_API_V1}/categories/${categoryId}/subcategories`,
      { next: { revalidate: 300 } },
    );
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as SubcategoryType[];
  } catch {
    return undefined;
  }
}

export async function getAllSubcategories(): Promise<
  SubcategoryType[] | undefined
> {
  try {
    const response = await fetch(`${ROUTE_API_V1}/subcategories`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as SubcategoryType[];
  } catch {
    return undefined;
  }
}

/** Loads recommendations using the current product's category ID. */
export async function getProductsByCategory(
  categoryId: string,
): Promise<ProductType[] | undefined> {
  try {
    const response = await fetch(
      `${ROUTE_API_V1}/products?category=${categoryId}`,
      { next: { revalidate: 300 } },
    );
    if (!response.ok) return undefined;
    const result = await response.json();
    return result.data as ProductType[];
  } catch {
    return undefined;
  }
}
