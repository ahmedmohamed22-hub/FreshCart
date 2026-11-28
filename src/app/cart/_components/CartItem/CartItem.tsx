import {
  removeProductFromCart,
  updateProductQuantity,
} from '@/actions/cart.action';
import { cartData, CartProduct } from '@/api/types/cart.type';
import { CartContext } from '@/context/CartContext';
import Image from 'next/image';
import { useContext } from 'react';


import { FaMinus, FaPlus, FaRegTrashAlt, FaCheck } from 'react-icons/fa';
import { toast } from 'sonner';

export default function CartItem({
  product,
  updatedCount,
  disabled,
  setDisabled,
  productDetails,
}: {
  product: CartProduct;
  updatedCount: (newCount: cartData) => void;
  disabled: boolean;
  setDisabled: (value: boolean) => void;
  productDetails: (value: cartData) => void;
}) {
  const { cartCount, setcartCount } = useContext(CartContext);
  const { product: item, count, price: cartPrice } = product;
  const price = cartPrice;

  async function updateProduct(id: string, newCount: number, sign: string) {
    setDisabled(true);
    try {
      const res = await updateProductQuantity(id, newCount);

      if (res.status === 'success') {
        toast.success(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });

        if (sign === '+') {
          setcartCount(cartCount + 1);
        } else {
          setcartCount(cartCount - 1);
        }

        updatedCount(res.data);
      } else {
        toast.error(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
      }
    } finally {
      setDisabled(false);
    }
  }

  async function removeProduct(id: string, count: number) {
    setDisabled(true);
    try {
      const res = await removeProductFromCart(id);
      if (res.status === 'success') {
        toast.success(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
        setcartCount(cartCount - count);
        updatedCount(res.data);
      } else {
        toast.error(res.message, {
          position: 'top-center',
          duration: 2000,
          className: 'bg-black! rounded-md! text-white!',
        });
        productDetails(res.data);
      }
    } finally {
      setDisabled(false);
    }
  }

  return (
    <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm">
      {/* Product thumbnail links this cart line to its catalog item. */}
      <div className="flex shrink-0 flex-col items-center gap-2">
        <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-gray-50">
          <Image
            src={product.product.imageCover}
            alt={product.product.title}
            fill
            className="object-contain"
          />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-green-600 px-2 py-0.5 text-[10px] font-medium text-white">
          <FaCheck size={8} /> In Stock
        </span>
      </div>

      {/* Name, category, and unit price identify the selected product. */}
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-900">
            {product.product.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded bg-green-50 px-2 py-0.5 font-medium text-green-700">
              {product.product.category.name}
            </span>
            <span className="text-gray-400">{product.product.slug}</span>
          </div>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm">
            <span className="font-bold text-green-600">{price.toLocaleString()} EGP</span>
            <span className="text-xs text-gray-400">per unit</span>
          </p>
        </div>

        <div className="flex items-end justify-between">
          {/* Quantity controls  */}
          <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
            <button
              disabled={disabled}
              onClick={() => updateProduct(product.product.id, count - 1, '-')}
              type="button"
              className="disabled:cursor-not-allowed disabled:opacity-50 flex h-8 w-8 cursor-pointer items-center justify-center text-gray-500 hover:bg-gray-50"
            >
              <FaMinus size={10} />
            </button>
            <span className="w-8 text-center text-sm font-semibold">
              {count}
            </span>
            <button
              disabled={disabled}
              onClick={() => updateProduct(product.product.id, count + 1, '+')}
              type="button"
              className="disabled:cursor-not-allowed disabled:opacity-50 flex h-8 w-8 cursor-pointer items-center justify-center bg-green-600 text-white hover:bg-green-700"
            >
              <FaPlus size={10} />
            </button>
          </div>

          {/* Line total reflects quantity; remove control deletes this product from the cart. */}
          <div className="flex items-end gap-3">
            <div className="text-right">
              <p className="text-[11px] text-gray-400">Total</p>
              <p className="text-lg font-bold text-gray-900">
                {(price * count).toLocaleString()}{' '}
                <span className="text-[10px] font-normal text-gray-400">
                  EGP
                </span>
              </p>
            </div>
            <button
              disabled={disabled}
              onClick={() => removeProduct(product.product.id, count)}
              type="button"
              className="disabled:cursor-not-allowed disabled:opacity-50 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
            >
              <FaRegTrashAlt size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
