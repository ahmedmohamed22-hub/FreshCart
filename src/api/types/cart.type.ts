
import { ProductType } from "./product.type";

export interface cartData {
  cartOwner: string;
  createdAt: string;
  products: CartProduct[];
  totalCartPrice: number;
  updatedAt: string;
  __v: number;
  _id: string;
}

export interface CartProduct {
  count:number;
  price: number;
  product: ProductType
}