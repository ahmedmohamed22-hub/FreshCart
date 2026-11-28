
import type { BrandType } from './brand.type';
import type { CategoryType } from './category.type';
import type { SubcategoryType } from './subcategory.type';

export interface ProductType {
  sold: number;
  images: string[];
  subcategory: SubcategoryType[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: CategoryType;
  brand: BrandType;
  ratingsAverage?: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  availableColors?: string[];
  priceAfterDiscount?: number;
}

export type { BrandType, CategoryType, SubcategoryType };
