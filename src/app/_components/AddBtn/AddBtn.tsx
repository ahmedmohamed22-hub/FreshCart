'use client';
import { addProductToCart } from '@/actions/cart.action';
import { CartContext } from '@/context/CartContext';
import { useContext, useState } from 'react';
import { toast } from 'sonner';
import { LoaderCircle } from 'lucide-react';

export default function AddBtn({
  classes,
  text,
  id,
}: {
  classes: string;
  text: string;
  id: string;
}) {
  const { cartCount, setcartCount } = useContext(CartContext);
  const [isLoading, setIsLoading] = useState(false);

  async function addProduct() {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const res = await addProductToCart(id);

      if (res?.status === 'success') {
        toast.success(res.message, {
          position: 'bottom-right',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
        setcartCount(cartCount + 1);
      } else {
        toast.error(
          res?.message ?? 'Could not add this product to your cart.',
          {
            position: 'bottom-right',
            duration: 2000,
            className: 'bg-black! rounded-md! text-white!',
          },
        );
      }
    } catch {
      toast.error('Could not add this product to your cart.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={addProduct}
      disabled={isLoading}
      aria-label={isLoading ? 'Adding product to cart' : 'Add product to cart'}
      aria-busy={isLoading}
      className={`${classes} cursor-pointer  disabled:opacity-70`}
    >
      {/* The button swaps its label for a spinner while the cart request is pending. */}
      {isLoading ? <LoaderCircle className="size-5 animate-spin" /> : text}
    </button>
  );
}
