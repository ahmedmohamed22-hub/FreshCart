'use client';
import { getLoggedUserCart } from '@/actions/cart.action';
import { CartProduct } from '@/api/types/cart.type';
import { createContext, ReactNode, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export const CartContext = createContext({
  cartCount: 0,
  setcartCount(num: number) {},
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cartCount, setcartCount] = useState(0);
  const { status } = useSession();

  useEffect(() => {
    let active = true;

    if (status !== 'authenticated') {
      setcartCount(0);
      return () => { active = false; };
    }

    async function getCart() {
      try {
        const res = await getLoggedUserCart();
        const products: CartProduct[] = Array.isArray(res?.data?.products)
          ? res.data.products
          : [];
        const sum = products.reduce((total, product) => total + (product.count || 0), 0);
        if (active) setcartCount(sum);
      } catch {
        if (active) setcartCount(0);
      }
    }

    void getCart();
    return () => { active = false; };
  }, [status]);

  return (
    <CartContext.Provider value={{ cartCount, setcartCount }}>
      {children}
    </CartContext.Provider>
  );
}
