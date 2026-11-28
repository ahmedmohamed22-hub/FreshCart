
import type { ProductType } from './product.type';

export type AllOrders = Order[];

export interface Order {
  _id: string;
  id: number | string;
  user: OrderUser;
  cartItems: OrderCartItem[];
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ShippingAddress { details: string; phone: string; city: string }
export interface OrderUser { _id: string; name: string; email: string; phone: string }
export interface OrderCartItem { count: number; _id: string; product: ProductType; price: number }
