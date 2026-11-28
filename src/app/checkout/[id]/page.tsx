
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { ClipboardCheck } from 'lucide-react';
import OrderSummaryCard from '../_components/OrderSummaryCard';
import CheckoutForm from '../_components/CheckoutForm';
import { getLoggedUserCart } from '@/actions/cart.action';
import type { cartData } from '@/api/types/cart.type';

export default async function CheckoutPage() {
  let cart: cartData | undefined;
  try {
    const response = await getLoggedUserCart();
    if (response?.status === 'success') cart = response.data as cartData;
  } catch {
    cart = undefined;
  }
  return (
    <main className="min-h-screen bg-slate-50/70">
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-9">
        {/* Navigation trail shows the shopper's path from home through the cart. */}
        <nav className="text-xs text-gray-500">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>{' '}
          /{' '}
          <Link href="/cart" className="hover:text-green-600">
            Cart
          </Link>{' '}
          /{' '}
          <span className="rounded px-1.5 py-0.5 text-gray-900">Checkout</span>
        </nav>

        {/* Checkout heading and back link frame the final purchase step. */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-5">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-green-900/15">
              <ClipboardCheck className="size-5" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Complete Your Order
              </h1>
              <p className="text-sm text-gray-500">
                Review your items and complete your purchase
              </p>
            </div>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm font-medium text-green-600 hover:underline"
          >
            <FaArrowLeft size={12} /> Back to Cart
          </Link>
        </div>

        <div className="mt-7 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6 xl:gap-8">
          {/* Left column contains delivery details and payment selection. */}
          <div className="space-y-5">
            {/* Form handles address fields and submits the selected payment method. */}
            <CheckoutForm />
          </div>

          {/* Sticky summary lists the real cart items and final payable amount. */}
          <OrderSummaryCard cart={cart} />
        </div>
      </section>

    </main>
  );
}
