'use client';

import { useTransition } from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

type WishlistToggleProps = {
  productId: string;
  className?: string;
  label?: string;
};

export default function WishlistToggle({
  productId,
  className,
  label,
}: WishlistToggleProps) {
  const [pending, startTransition] = useTransition();
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(productId);

  function toggle() {
    startTransition(async () => {
      await toggleWishlist(productId);
    });
  }

  const defaultStyle =
    'flex size-10 rounded-full bg-white shadow-sm hover:scale-105';

  return (
    <button
      type="button"
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={saved}
      disabled={pending}
      onClick={toggle}
      className={`${className ?? defaultStyle} inline-flex cursor-pointer items-center justify-center gap-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 ${saved ? 'text-rose-500' : 'text-slate-600 hover:text-rose-500'}`}
    >
      <Heart className="size-4" fill={saved ? 'currentColor' : 'none'} />
      {label && <span>{saved ? 'Added to Wishlist' : label}</span>}
    </button>
  );
}
