import Image from 'next/image';
import { ClipboardList, MapPin, Phone, Receipt } from 'lucide-react';
import type { Order } from '@/api/types/order.type';

export default function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="border-t border-gray-100 bg-gray-50/60 p-4">
      {/*  ordered products with quantity  */}
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-700">
        <ClipboardList className="size-4 text-green-600" />
        Order Items
      </div>
      <ul className="mb-4 space-y-2">
        {order.cartItems.map((item) => (
          <li
            key={item._id}
            className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3"
          >
            <Image
              src={item.product.imageCover}
              alt={item.product.title}
              width={40}
              height={40}
              className="size-10 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {item.product.title}
              </p>
              <p className="text-xs text-gray-500">
                {item.count} × {item.price} EGP
              </p>
            </div>
            <p className="text-sm font-bold text-gray-900">
              {(item.price * item.count).toLocaleString()} EGP
            </p>
          </li>
        ))}
      </ul>

      {/* Delivery details and order totals */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* Address information from the order's saved shipping address. */}
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-700">
            <MapPin className="size-4 text-sky-600" />
            Delivery Address
          </div>
          <p className="text-sm font-semibold text-gray-900">
            {order.shippingAddress.city}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {order.shippingAddress.details}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
            <Phone className="size-3" />
            {order.shippingAddress.phone}
          </p>
        </div>

        {/* Item count, shipping charge, and final order total. */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-700">
            <Receipt className="size-4 text-amber-600" />
            Order Summary
          </div>
          <dl className="space-y-1.5 text-xs text-gray-600">
            <div className="flex justify-between">
              <dt>Items</dt>
              <dd>{order.cartItems.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>
                {order.shippingPrice === 0
                  ? 'Free'
                  : `${order.shippingPrice} EGP`}
              </dd>
            </div>
            <div className="flex justify-between border-t border-amber-200 pt-2 text-sm font-bold text-gray-900">
              <dt>Total</dt>
              <dd>{order.totalOrderPrice.toLocaleString()} EGP</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
