'use server';

import { getMyToken } from '@/utilites';
import { ROUTE_API_V1 } from '@/lib/api';

const API = `${ROUTE_API_V1}/wishlist`;


async function wishlistRequest(path = '', init: RequestInit = {}) {
  let token: string | undefined;
  try {
    token = await getMyToken();
  } catch {
    token = undefined;
  }
  if (!token) return { ok: false, message: 'Please sign in to view your wishlist.' };
  try {
    const response = await fetch(`${API}${path}`, {
      ...init,
      headers: { token: String(token), 'content-type': 'application/json', ...init.headers },
      cache: 'no-store',
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch {
    return { ok: false, message: 'Unable to reach your wishlist right now.' };
  }
}

export async function getWishlist() {
  return wishlistRequest();
}

export async function getWishlistProductIds(): Promise<string[]> {
  // Product cards only need IDs to render their saved/unsaved heart state.
  const result = await wishlistRequest();
  const products = Array.isArray(result.data) ? result.data : [];
  return products.map((product: { _id?: string; id?: string }) => product._id ?? product.id).filter((id: string | undefined): id is string => Boolean(id));
}

export async function addToWishlist(productId: string) {
  return wishlistRequest('', { method: 'POST', body: JSON.stringify({ productId }) });
}

export async function removeFromWishlist(productId: string) {
  return wishlistRequest(`/${productId}`, { method: 'DELETE' });
}
