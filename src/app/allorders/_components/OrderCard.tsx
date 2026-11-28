'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  MapPin,
  Package,
} from 'lucide-react';
import OrderDetails from '../_components/OrderDetails';
import type { Order } from '@/api/types/order.type';
import { statusStyles, paymentStyles } from './Order.data';

export default function OrderCard({ order }: { order: Order }) {
  const [isOpen, setIsOpen] = useState(false);

  const status = statusStyles[order.isDelivered ? 'on-the-way' : 'processing'];
  const StatusIcon = status.icon;
  const pay =
    paymentStyles[
      order.paymentMethodType.toLowerCase() === 'cash' ? 'cash' : 'card'
    ];
  const PayIcon = pay.icon;

  return (
    <article
      className={`rounded-2xl border bg-white shadow-sm ${
        isOpen ? 'border-green-300 shadow-green-100' : 'border-gray-100'
      }`}
    >
      {/*  order overview */}
      <div className="flex items-start gap-4 p-4">
        {/* First ordered product. */}
        <div className="relative shrink-0">
          <Image
            src={order.cartItems[0]?.product.imageCover ?? '/file.svg'}
            alt={`Order ${order.id}`}
            width={80}
            height={80}
            className="size-20 rounded-xl border border-gray-100 object-cover"
          />
          {order.cartItems.length > 1 && (
            <span className="absolute -top-2 -left-2 flex size-6 items-center justify-center rounded-full bg-gray-900 text-[10px] font-semibold text-white">
              +{order.cartItems.length - 1}
            </span>
          )}
        </div>

        {/* Core order metadata and amount paid for the order. */}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span
            className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${status.className}`}
          >
            <StatusIcon className="size-3" />
            {status.label}
          </span>

          <h3 className="text-base font-bold text-gray-900">
            <span className="text-gray-400">#</span> {order.id}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="size-3" />{' '}
              {new Date(order.createdAt).toLocaleDateString()}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1">
              <Package className="size-3" /> {order.cartItems.length}{' '}
              {order.cartItems.length === 1 ? 'item' : 'items'}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="size-3" /> {order.shippingAddress.city}
            </span>
          </div>

          <p className="mt-1 text-xl font-extrabold text-gray-900">
            {order.totalOrderPrice.toLocaleString('en-US')}{' '}
            <span className="text-xs font-normal text-gray-400">EGP</span>
          </p>
        </div>

        {/* Payment method indicator and control for expanding the full order details. */}
        <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
          <span
            className={`flex size-8 items-center justify-center rounded-lg ${pay.className}`}
          >
            <PayIcon className="size-4" />
          </span>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isOpen
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {isOpen ? 'Hide' : 'Details'}
            {isOpen ? (
              <ChevronUp className="size-3.5" />
            ) : (
              <ChevronDown className="size-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded item, delivery, and price breakdown is rendered only when requested. */}
      {isOpen && <OrderDetails order={order} />}
    </article>
  );
}
