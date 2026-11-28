'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useSession } from 'next-auth/react';
import { addToWishlist, getWishlistProductIds, removeFromWishlist } from '@/actions/wishlist.action';

type WishlistContextValue = {
  productIds: string[];
  isSaved: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<boolean>;
  refreshWishlist: () => Promise<void>;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistContextProvider({ children }: { children: React.ReactNode }) {
  const [productIds, setProductIds] = useState<string[]>([]);
  const productIdsRef = useRef<string[]>([]);
  const { status } = useSession();

  // Load saved product IDs from the server so every product card has the same heart state.
  const refreshWishlist = useCallback(async () => {
    try {
      const ids = await getWishlistProductIds();
      productIdsRef.current = ids;
      setProductIds(ids);
    } catch {
      productIdsRef.current = [];
      setProductIds([]);
    }
  }, []);

  // Load counts after sign-in and clear account-specific data after sign-out.
  useEffect(() => {
    if (status === 'authenticated') {
      void refreshWishlist();
      return;
    }

    if (status === 'unauthenticated') {
      productIdsRef.current = [];
      setProductIds([]);
    }
  }, [status, refreshWishlist]);

  const isSaved = useCallback((productId: string) => productIds.includes(productId), [productIds]);

  const toggleWishlist = useCallback(async (productId: string) => {
    // Update local state only after the matching server mutation succeeds.
    const wasSaved = productIdsRef.current.includes(productId);
    const result = wasSaved ? await removeFromWishlist(productId) : await addToWishlist(productId);
    if (!result.ok) {
      toast.error(result.message ?? 'Sign in to save products.');
      return false;
    }
    const next = wasSaved ? productIdsRef.current.filter((id) => id !== productId) : [...productIdsRef.current, productId];
    productIdsRef.current = next;
    setProductIds(next);
    toast.success(wasSaved ? 'Removed from wishlist' : 'Added to wishlist');
    return true;
  }, []);

  const value = useMemo(() => ({ productIds, isSaved, toggleWishlist, refreshWishlist }), [productIds, isSaved, toggleWishlist, refreshWishlist]);
  // Make one shared wishlist API available to cards, the navbar, and the wishlist page.
  return (
    <WishlistContext.Provider value={value}>
      {/* App content reads and updates shared saved-product state through this provider. */}
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistContextProvider');
  return context;
}
