'use client';

import Link from 'next/link';
import { FaShoppingCart, FaRegTrashAlt } from 'react-icons/fa';
import { perks } from '@/data/perks';

import { useContext, useEffect, useState } from 'react';
import { clearCart, getLoggedUserCart } from '@/actions/cart.action';
import { cartData, CartProduct } from '@/api/types/cart.type';
import { toast } from 'sonner';
import { CartContext } from '@/context/CartContext';
import CartItem from './_components/CartItem/CartItem';
import PerkItem from '../_components/PerkItem/PerkItem';
import OrderSummary from './_components/OrderSummary/OrderSummary';

import 'react-loading-skeleton/dist/skeleton.css';

export default function Cart() {
  const [productDetails, setproductDetails] = useState<null | cartData>(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const { cartCount, setcartCount } = useContext(CartContext);
  const [cartId, setcartId] = useState('');

  useEffect(() => {
    async function getUserCart() {
      const res = await getLoggedUserCart();
      setcartId(res.cartId);

      if (res.status === 'success') {
        setproductDetails(res.data);
      }
    }
    getUserCart();
  }, []);

  // update Count to send as prop to cartItem

  function updateCount(newCount: cartData) {
    setproductDetails(newCount);
  }

  async function clearAllCart() {
    try {
      const res = await clearCart();
      if (res.status === 'success') {
        toast.success(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
        setcartCount(0);
        setproductDetails(res.data);
      } else {
        toast.error(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
      }
    } catch (err) {
      return err;
    }
  }

  const products = productDetails?.products ?? [];

  if (!productDetails) {
    return (
      <div className="flex h-screen justify-center  my-20 font-bold text-4xl">
        Loading....
      </div>
    );
  }
  return productDetails.products.length > 0 ? (
    <main className="bg-gray-50">
      <section className="mx-auto max-w-6xl px-6 py-8">
        {/* Navigation trail returns shoppers to home from the cart. */}
        <nav className="text-xs text-gray-500">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>{' '}
          / <span className="text-gray-900">Shopping Cart</span>
        </nav>

        {/* Cart heading and count summarize how many products are selected. */}
        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-white">
            <FaShoppingCart size={22} />
          </span>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>

            {/* Count comes from the actual products in the loaded cart. */}
            <p className="text-sm text-gray-500">
              You have{' '}
              <span className="font-semibold text-green-600">
                {products.length}
              </span>{' '}
              in your cart
            </p>
          </div>
        </div>

        {/* Cart content pairs editable product rows with the live totals and checkout action. */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          {products.length > 0 && (
            <>
              <div className="space-y-4">
                {/* Each row reports quantity and removal changes back to this page. */}
                {productDetails?.products.map((product: CartProduct) => (
                  <CartItem
                    key={product.product.id}
                    product={product}
                    updatedCount={updateCount}
                    disabled={isDisabled}
                    setDisabled={setIsDisabled}
                    productDetails={setproductDetails}
                  />
                ))}

                {/* Secondary actions keep shopping or clear every cart item. */}
                <div className="flex items-center justify-between pt-2 text-sm">
                  <Link href="/" className="text-green-600 hover:underline">
                    ← Continue Shopping
                  </Link>
                  <button
                    onClick={clearAllCart}
                    type="button"
                    className="flex cursor-pointer items-center gap-2 text-gray-500 hover:text-red-500"
                  >
                    <FaRegTrashAlt size={12} /> Clear all items
                  </button>
                </div>
              </div>
            </>
          )}
          {/* Summary uses the current API cart total and cart ID for checkout. */}
          <OrderSummary
            itemsCount={products.length}
            subtotal={productDetails?.totalCartPrice}
            shipping={0}
            cartId={cartId}
          />
        </div>
      </section>

      {/* Store service benefits remain visible beneath the cart. */}
      <section className="bg-green-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-6 lg:grid-cols-4">
          {perks.map((perk) => (
            <PerkItem
              key={perk.title}
              icon={perk.icon}
              title={perk.title}
              text={perk.text}
            />
          ))}
        </div>
      </section>
    </main>
  ) : (
    <div className="flex h-screen my-20 font-bold justify-center text-4xl">
      No Items To Show!
    </div>
  );
}
