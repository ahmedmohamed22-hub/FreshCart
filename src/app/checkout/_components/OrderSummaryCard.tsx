
import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { FaShoppingBag } from 'react-icons/fa';
import type { cartData } from '@/api/types/cart.type';
import SectionCard from './SectionCard';

const money = (amount: number) => `${amount.toLocaleString('en-US')} EGP`;

export default function OrderSummaryCard({ cart }: { cart?: cartData }) {
  const items = cart?.products ?? [];
  const quantity = items.reduce((total, item) => total + item.count, 0);
  const subtotal = cart?.totalCartPrice ?? 0;
  const deliveryLabel = subtotal >= 500 ? 'Free' : 'Calculated at order';

  return (
    <SectionCard icon={FaShoppingBag} title="Order Summary" subtitle={`${quantity} ${quantity === 1 ? 'item' : 'items'}`} className="lg:sticky lg:top-24">
      <div className="space-y-4 p-4 sm:p-5">
        {/* Checkout  */}
        {items.length ? (
          <ul className="max-h-64 space-y-2 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.product._id} className="flex items-center gap-3 rounded-lg bg-slate-50/80 p-2.5">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-[#f7f9f5]">
                  <Image src={item.product.imageCover} alt={item.product.title} fill sizes="56px" className="object-contain p-1.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium leading-5 text-slate-800">{item.product.title}</p>
                  <p className="mt-1 text-xs text-slate-500">Qty {item.count} · {money(item.price)} each</p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-slate-900">{money(item.price * item.count)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl bg-slate-50 px-4 py-7 text-center">
            {/* Empty checkout  */}
            <p className="font-medium text-slate-800">Your cart is empty</p>
            <p className="mt-1 text-sm text-slate-500">Add items before placing an order.</p>
            <Link href="/shop" className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">Browse products</Link>
          </div>
        )}

        {/* Subtotal */}
        <dl className="space-y-2 border-t border-slate-100 pt-3 text-sm">
          <div className="flex justify-between text-slate-600"><dt>Subtotal</dt><dd className="font-medium text-slate-900">{money(subtotal)}</dd></div>
          <div className="flex justify-between text-slate-600"><dt className="flex items-center gap-2"><Truck className="size-4 text-primary" />Delivery</dt><dd className="font-medium text-primary">{deliveryLabel}</dd></div>
        </dl>

        {/* Final  */}
        <div className="flex items-end justify-between border-t border-slate-100 pt-4">
          <div><p className="font-semibold text-slate-900">Items total</p><p className="mt-0.5 text-xs text-slate-500">Delivery confirmed at payment</p></div>
          <p className="text-xl font-bold tracking-tight text-primary sm:text-2xl">{money(subtotal)}</p>
        </div>

        {/* This button submits the separate checkout form and stays disabled for an empty cart. */}
        <button type="submit" form="checkoutForm" disabled={!items.length} className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-white shadow-sm shadow-green-900/15 transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-slate-300">
          <CreditCard className="size-4" />Place order
        </button>
        {/* Three concise service assurances close the summary card. */}
        <div className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-3 text-center text-[10px] text-slate-500">
          <span className="flex flex-col items-center gap-1 px-1"><ShieldCheck className="size-3.5 text-primary" />Secure</span>
          <span className="flex flex-col items-center gap-1 px-1"><Truck className="size-3.5 text-blue-500" />Fast delivery</span>
          <span className="flex flex-col items-center gap-1 px-1"><RotateCcw className="size-3.5 text-orange-500" />Easy returns</span>
        </div>
      </div>
    </SectionCard>
  );
}
