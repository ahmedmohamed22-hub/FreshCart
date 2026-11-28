'use client';

import Link from 'next/link';
import { useContext, useState } from 'react';

import { useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  ChevronDown,
  Heart,
  Headset,
  Menu,
  Search,
  ShoppingCart,
  UserRound,
  X,
  LogOut,
} from 'lucide-react';
import type { CategoryType } from '@/api/types/category.type';
import { CartContext } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import TopNav from '../TopNav/TopNav';
import {
  accountNavigation,
  mobileAccountNavigation,
  primaryNavigation,
} from './navbar-links';

type NavbarProps = {
  categories?: CategoryType[];
};

export default function Navbar({ categories = [] }: NavbarProps) {
  const router = useRouter();
  const { cartCount } = useContext(CartContext);
  const { productIds } = useWishlist();
  const { data: session, status } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const accountName = session?.user?.name ?? '';
  const closeMobile = () => setMobileOpen(false);

  function handleSearch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(
      new FormData(event.currentTarget).get('q') ?? '',
    ).trim();
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop');
    closeMobile();
  }

  return (
    <>
      <TopNav
        loggedIn={status === 'authenticated'}
        accountName={accountName}
        onSignOut={() => signOut({ callbackUrl: '/login' })}
      />
      {/* Main header */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white shadow-md">
        <div className="mx-auto flex h-16.5 max-w-350 items-center gap-3 px-4 sm:px-6 xl:h-18.5 xl:gap-5 xl:px-8">
          {/* Logo */}
          <Link href="/" aria-label="FreshCart home">
            <span className="flex shrink-0 items-center gap-1.5 text-[21px] font-bold tracking-tight text-[#263746] xl:gap-2 xl:text-[26px]">
              <ShoppingCart
                className="size-6 text-primary xl:size-7"
                strokeWidth={2.5}
              />
              <span>FreshCart</span>
            </span>
          </Link>

          {/* Desktop search  */}
          <div className="hidden lg:flex flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative w-full">
              <label className="sr-only" htmlFor="site-search">
                Search products
              </label>
              <input
                id="site-search"
                name="q"
                type="search"
                placeholder="Search for products, brands and more..."
                className="h-11 w-full rounded-full border border-slate-200 bg-white pl-5 pr-12 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-primary focus-visible:outline-none focus:ring-0 transition"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1 top-1 flex size-9 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark"
              >
                <Search className="size-4 cursor-pointer" />
              </button>
            </form>
          </div>

          {/*  desktop links */}
          <nav className="hidden shrink-0 items-center gap-5 xl:flex 2xl:gap-7">
            {primaryNavigation.map((item) =>
              item.kind === 'categories' ? (
                /* Desktop category dropdown */
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 py-3 text-sm font-medium text-slate-600 transition hover:text-primary"
                  >
                    {item.label}
                    <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 grid w-64 translate-y-1 gap-1 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <Link
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:bg-green-50"
                    >
                      All categories
                    </Link>
                    {categories.map((category) => (
                      <Link
                        key={category._id}
                        href={`/categories/${category._id}`}
                        className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-green-50 hover:text-primary"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-700 hover:text-primary"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          {/* Account  */}
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:gap-3 ">
            <Link
              href="/support"
              className="hidden items-center gap-2 border-r border-slate-200 pr-3 text-[11px] leading-tight text-slate-500 lg:flex xl:pr-4"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-green-50 text-primary">
                <Headset className="size-4.5" />
              </span>
              <span>
                Support
                <br />
                <strong className="font-semibold text-slate-800">
                  24/7 Help
                </strong>
              </span>
            </Link>
            {/* Wishlist  */}
            <Link
              href="/wishlist"
              aria-label={`Wishlist${productIds.length ? `, ${productIds.length} items` : ''}`}
              className="relative flex size-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-green-50 hover:text-primary"
            >
              <Heart
                className="size-5.25"
                fill={productIds.length ? 'currentColor' : 'none'}
              />
              {productIds.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {productIds.length}
                </span>
              )}
            </Link>

            {/* Cart  */}
            <Link
              href="/cart"
              aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ''}`}
              className="relative flex size-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-green-50 hover:text-primary"
            >
              <ShoppingCart className="size-5.25" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            {/* account dropdown only when logged in */}
            {status === 'unauthenticated' ? (
              <Link
                href="/login"
                className="hidden h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-dark md:inline-flex"
              >
                <UserRound className="size-4 " />
                Sign In
              </Link>
            ) : (
              <div className="group relative hidden md:block">
                <button
                  type="button"
                  aria-label="Open account menu"
                  className="flex size-10 items-center justify-center rounded-full bg-green-50 text-primary transition hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                >
                  <UserRound className="size-5 " />
                </button>
                <div className="invisible absolute right-0 top-full z-50 mt-2 w-64 translate-y-1 overflow-hidden rounded-2xl border border-slate-100 bg-white opacity-0 shadow-xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4">
                    <span className="flex size-10 items-center justify-center rounded-full bg-green-100 text-primary">
                      <UserRound className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-500">
                        Signed in as
                      </span>
                      <span className="block truncate text-sm font-semibold text-slate-800">
                        {accountName}
                      </span>
                    </span>
                  </div>
                  <div className="p-2">
                    {accountNavigation.map(({ href, label, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-green-50"
                      >
                        <Icon className="size-4 text-slate-400" /> {label}
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 p-2">
                    <button
                      type="button"
                      onClick={() => signOut({ callbackUrl: '/login' })}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <LogOut className="size-4" /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile menu  */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="cursor-pointer flex size-10 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark md:hidden "
            >
              {mobileOpen ? (
                <X className="size-5  " />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-70 md:hidden">
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMobile}
              className="absolute inset-0 bg-slate-950/40 "
            />
            <aside className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-white shadow-2xl sm:w-85">
              {/* Drawer brand and close control. */}
              <div className="flex h-17 items-center justify-between border-b border-slate-100 px-4">
                <Link
                  href="/"
                  onClick={closeMobile}
                  aria-label="FreshCart home"
                >
                  <span className="flex shrink-0 items-center gap-1.5 text-[21px] font-bold tracking-tight text-[#263746] xl:gap-2 xl:text-[26px]">
                    <ShoppingCart
                      className="size-6 text-primary xl:size-7"
                      strokeWidth={2.5}
                    />
                    <span>FreshCart</span>
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeMobile}
                  className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Search  */}
              <div className="border-b border-slate-100 px-4 py-4">
                <form onSubmit={handleSearch} className="relative w-full">
                  <label className="sr-only" htmlFor="mobile-search">
                    Search products
                  </label>
                  <input
                    id="mobile-search"
                    name="q"
                    type="search"
                    placeholder="Search for products, brands and more..."
                    className="h-11 w-full rounded-full border border-slate-200 bg-white pl-5 pr-12 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-slate-300 focus-visible:outline-none focus:ring-0"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-1 top-1 flex size-9 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark"
                  >
                    <Search className="size-4" />
                  </button>
                </form>
              </div>

              {/*  mobile  nav */}
              <nav className="space-y-1 border-b border-slate-100 px-4 py-4 text-sm text-slate-700">
                {primaryNavigation.map((item) =>
                  item.kind === 'categories' ? (
                    <details key={item.label} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 hover:bg-green-50">
                        {item.label}
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="ml-3 border-l border-green-100 py-1 pl-2">
                        <Link
                          onClick={closeMobile}
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-green-50"
                        >
                          All categories
                        </Link>
                        {categories.map((category) => (
                          <Link
                            key={category._id}
                            onClick={closeMobile}
                            href={`/categories/${category._id}`}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-green-50"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      key={item.href}
                      onClick={closeMobile}
                      href={item.href}
                      className="block rounded-lg px-3 py-2.5 hover:bg-green-50"
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </nav>

              {/* Quick access to saved products and cart */}
              <div className="space-y-1 border-b border-slate-100 px-4 py-3 text-sm text-slate-700">
                <Link
                  onClick={closeMobile}
                  href="/wishlist"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-green-50"
                >
                  <Heart className="size-4 text-primary" /> Wishlist
                  {productIds.length > 0 && (
                    <span className="ml-auto text-xs text-slate-400">
                      {productIds.length}
                    </span>
                  )}
                </Link>
                <Link
                  onClick={closeMobile}
                  href="/cart"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-green-50"
                >
                  <ShoppingCart className="size-4 text-primary" /> Cart
                  {cartCount > 0 && (
                    <span className="ml-auto text-xs text-slate-400">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>

              {/* Signed-in account links or sign-in/register actions for guests. */}
              <div className="px-4 py-4">
                {status === 'unauthenticated' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      onClick={closeMobile}
                      href="/login"
                      className="rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white"
                    >
                      Sign In
                    </Link>
                    <Link
                      onClick={closeMobile}
                      href="/register"
                      className="rounded-lg border border-primary px-3 py-2.5 text-center text-sm font-semibold text-primary"
                    >
                      Sign Up
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center  rounded-lg  py-2.5 text-sm text-slate-600 hover:bg-green-50 cursor-pointer">
                      <span className="flex size-9 items-center justify-center rounded-full  text-slate-500">
                        <UserRound className="size-4 hover:bg-green-50" />
                      </span>
                      <span className="truncate text-sm font-medium text-slate-700">
                        {accountName}
                      </span>
                    </div>
                    {mobileAccountNavigation.map(
                      ({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          onClick={closeMobile}
                          href={href}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-green-50"
                        >
                          <Icon className="size-4 text-slate-400" /> {label}
                        </Link>
                      ),
                    )}
                    <button
                      type="button"
                      onClick={() => signOut({ callbackUrl: '/login' })}
                      className="cursor-pointer mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="size-4" /> Sign Out
                    </button>
                  </>
                )}
              </div>

              {/* Support link  */}
              <div className="mx-4 mb-4 mt-auto flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <span className="flex size-9 items-center justify-center rounded-full bg-green-100 text-primary">
                  <Headset className="size-4" />
                </span>
                <p className="text-xs text-slate-500">
                  Need help?
                  <Link
                    href="mailto:support@freshcart.com"
                    className="block font-semibold text-primary"
                  >
                    Contact Support
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        )}
      </header>
    </>
  );
}
