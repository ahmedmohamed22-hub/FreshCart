'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { HeartOff } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

export default function WishlistRemoveButton({
  productId,
}: {
  productId: string;
}) {
  const [pending, startTransition] = useTransition();
  const { toggleWishlist } = useWishlist();
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Remove from wishlist"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const removed = await toggleWishlist(productId);
          if (removed) router.refresh();
        })
      }
      className="flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
    >
      <HeartOff className="size-4" />
    </button>
  );
}
