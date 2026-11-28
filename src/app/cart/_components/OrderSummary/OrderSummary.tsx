'use client';

import Link from 'next/link';

import {
  FaShoppingBag,
  FaTruck,
  FaTag,
  FaLock,
  FaShieldAlt,
} from 'react-icons/fa';

export default function OrderSummary({
  itemsCount,
  subtotal,
  shipping,
  cartId,
}: {
  itemsCount?: number;
  subtotal: number;
  shipping: number;
  cartId: string;
}) {
  return (
    <aside className="overflow-hidden rounded-xl bg-white shadow-md lg:sticky lg:top-24">
      {/* Summary heading and current item count. */}
      <div className="bg-linear-to-r from-green-600 to-green-500 p-5 text-white">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <FaShoppingBag size={16} /> Order Summary
        </h2>
        <p className="mt-1 text-xs text-green-100">
          {itemsCount} items in your cart
        </p>
      </div>

      <div className="space-y-4 p-5">
        {/* Delivery threshold message is shown when shipping is free. */}
        {shipping === 0 && (
          <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaTruck size={14} />
            </span>
            <div className="text-xs">
              <p className="font-semibold text-green-700">Free Shipping!</p>
              <p className="text-gray-500">You qualify for free delivery</p>
            </div>
          </div>
        )}

        {/* Subtotal and delivery fee are listed before calculating the final total. */}
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">{subtotal} EGP</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-semibold text-green-600">
              {shipping === 0 ? 'FREE' : `${shipping} EGP`}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="font-semibold text-gray-900">Total</span>
          <span className="text-xl font-bold text-gray-900">
            {subtotal + shipping}{' '}
            <span className="text-xs font-normal text-gray-400">EGP</span>
          </span>
        </div>

        {/* Promo action and checkout link; the cart ID is passed to the checkout route. */}
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <FaTag size={12} /> Apply Promo Code
        </button>

        <Link
          href={`/checkout/${cartId}`}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700"
        >
          <FaLock size={12} /> Secure Checkout
        </Link>

        {/* Security and delivery assurances sit beneath the main checkout action. */}
        <div className="flex justify-center gap-4 text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <FaShieldAlt size={11} className="text-green-600" /> Secure Payment
          </span>
          <span className="flex items-center gap-1">
            <FaTruck size={11} className="text-blue-600" /> Fast Delivery
          </span>
        </div>

        {/* Return path to continue browsing instead of checking out. */}
        <Link
          href="/"
          className="block text-center text-sm font-medium text-green-600 hover:underline"
        >
          ← Continue Shopping
        </Link>
      </div>
    </aside>
  );
}
