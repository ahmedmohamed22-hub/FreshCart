'use server';

import { CheckOutSchemaType } from '@/schemas/checkout.schema';
import { getMyToken } from '@/utilites';
import { jwtDecode } from 'jwt-decode';
import { ROUTE_API_V1 } from '@/lib/api';
import type { Order } from '@/api/types/order.type';

type UserOrdersResult = {
  ok: boolean;
  orders: Order[];
  message?: string;
};

type RouteOrdersResponse = {
  message?: string;
  data?: unknown;
  orders?: unknown;
  status?: string;
};


function extractOrderList(payload: unknown, depth = 0): Order[] {
  if (Array.isArray(payload)) return payload as Order[];
  if (!payload || typeof payload !== 'object' || depth > 3) return [];

  const record = payload as Record<string, unknown>;
  for (const key of ['data', 'orders', 'docs', 'results']) {
    const candidate = record[key];
    if (Array.isArray(candidate)) return candidate as Order[];
    const nested = extractOrderList(candidate, depth + 1);
    if (nested.length) return nested;
  }
  return [];
}

export async function onlinePayment(
  id: string = process.env.NEXTAUTH_URL!,
  url: string,
  values: CheckOutSchemaType,
) {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(
    `${ROUTE_API_V1}/orders/checkout-session/${id}?url=${url}`,
    {
      method: 'POST',
      body: JSON.stringify({ shippingAddress: values }),
      headers: {
        'content-type': 'application/json',
        token: token as string,
      },
    },
  );

  const data = res.json();

  return data;
}

export async function createCashOrder(
  id: string,

  values: CheckOutSchemaType,
) {
  const token = await getMyToken();

  if (!token) {
    throw new Error('Please Login First');
  }

  const res = await fetch(`${ROUTE_API_V1}/orders/${id}`, {
    method: 'POST',
    body: JSON.stringify({ shippingAddress: values }),
    headers: {
      'content-type': 'application/json',
      token: token as string,
    },
  });

  const data = res.json();

  return data;
}

export async function getAllOrders(): Promise<UserOrdersResult> {
  try {
    const token = await getMyToken();
    if (!token) {
      return {
        ok: false,
        orders: [],
        message:
          'Your session token is missing or expired. Sign in again to view your orders.',
      };
    }

    const decodedToken = jwtDecode<{ id?: string; userId?: string; _id?: string }>(token);
    const userId = decodedToken.id ?? decodedToken.userId ?? decodedToken._id;
    if (!userId) {
      return {
        ok: false,
        orders: [],
        message:
          'Your login token does not contain a user ID. Sign out and sign in again.',
      };
    }

    const endpoint = `${ROUTE_API_V1}/orders/user/${encodeURIComponent(userId)}`;
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: { token, accept: 'application/json' },
      cache: 'no-store',
    });
    const data = (await res.json().catch(() => ({}))) as RouteOrdersResponse;
    if (!res.ok || data.status === 'error' || data.status === 'fail') {
      return {
        ok: false,
        orders: [],
        message:
          data.message ??
          `Orders request failed (${res.status} ${res.statusText}).`,
      };
    }

    return { ok: true, orders: extractOrderList(data) };
  } catch (error) {
    console.error('Failed to load the signed-in user orders:', error);
    return {
      ok: false,
      orders: [],
      message:
        error instanceof Error
          ? `Could not load your orders: ${error.message}`
          : 'Could not load your orders. Please try again.',
    };
  }
}
