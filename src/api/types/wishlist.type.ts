
import type { ProductType } from './product.type';

export type WishlistProductType = Pick<ProductType, '_id' | 'id' | 'title' | 'imageCover' | 'price' | 'priceAfterDiscount' | 'ratingsAverage' | 'category' | 'quantity'>;
