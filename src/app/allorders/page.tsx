import Link from 'next/link';
import { AlertCircle, Package, PackageOpen, ShoppingBag } from 'lucide-react';
import { getAllOrders } from '@/actions/order.action';
import OrderCard from './_components/OrderCard';

export default async function AllOrdersPage() {
  const result = await getAllOrders();
  const orders = [...result.orders].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  );

  return (
    <main className="min-h-[65vh] bg-slate-50/70">
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9 lg:py-12">
        {/* Breadcrumb  */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-700">My Orders</span>
        </nav>
        {/*title */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
              <Package className="size-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                My Orders
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Track and manage your {orders.length}{' '}
                {orders.length === 1 ? 'order' : 'orders'}.
              </p>
            </div>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <ShoppingBag className="size-4" /> Continue shopping
          </Link>
        </div>

        {/* Show the API error */}
        {!result.ok ? (
          <div className="rounded-2xl border border-rose-100 bg-white px-6 py-12 text-center">
            <AlertCircle className="mx-auto size-10 text-rose-500" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              We couldn’t load your orders
            </h2>
            <p className="mt-2 text-sm text-slate-500">{result.message}</p>
          </div>
        ) : orders.length ? (
          <div className="space-y-3">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <PackageOpen className="mx-auto size-10 text-primary" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No orders yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Orders will appear here after your first checkout.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white"
            >
              Start shopping
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
