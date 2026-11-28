'use server';

import { getMyToken } from '@/utilites';
import { ROUTE_API_V2 } from '@/lib/api';

export async function addProductToCart(productId: string) {
  try{
    const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First!');
  }

  
  const res = await fetch(`${ROUTE_API_V2}/cart`, {
    method: 'POST',
    headers: {
      token: token as string,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ productId: productId }),
  });

  const data = await res.json();

  return data;
  }catch(err){
    return err
  }
}


export async function getLoggedUserCart() {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(`${ROUTE_API_V2}/cart`, {
    headers: {
      token: token as string,
      'content-type': 'application/json',
    },
  });

  const data = await res.json();
  return data;
}


export async function updateProductQuantity(id: string, count: number) {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(`${ROUTE_API_V2}/cart/${id}`, {
    method: 'PUT',
    headers: {
      token: token as string,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ count: count }),
  });

  const data = await res.json();
  return data;
}


export async function removeProductFromCart(id: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(`${ROUTE_API_V2}/cart/${id}`, {
    method: 'DELETE',
    headers: {
      token: token as string,
      'content-type': 'application/json',
    },
  });

  const data = await res.json();
  return data;
}

export async function clearCart() {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(`${ROUTE_API_V2}/cart`, {
    method: 'DELETE',
    headers: {
      token: token as string,
      'content-type': 'application/json',
    },
  });

  const data = await res.json();
  return data;
}


