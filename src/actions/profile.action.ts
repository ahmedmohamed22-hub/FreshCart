'use server';

import { getMyToken } from '@/utilites';
import { ROUTE_API_V1 } from '@/lib/api';

async function profileRequest(path: string, method: string, body?: Record<string, string>) {
  const token = await getMyToken();
  if (!token) return { ok: false, message: 'Sign in to manage your account.' };
  try {
    const response = await fetch(`${ROUTE_API_V1}${path}`, {
      method,
      headers: { token: String(token), ...(body ? { 'content-type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: 'no-store',
    });
    const data = await response.json();
    return { ok: response.ok, message: data.message ?? 'Account updated.', data: data.data };
  } catch {
    return { ok: false, message: 'Could not reach the account service.' };
  }
}

export async function updateMyProfile(values: { name: string; email: string; phone: string }) {
  const profile = { name: values.name, email: values.email };
  if (values.phone.trim()) Object.assign(profile, { phone: values.phone.trim() });
  return profileRequest('/users/updateMe/', 'PUT', profile);
}

export async function getMyAddresses() {
  return profileRequest('/addresses', 'GET');
}

export async function addMyAddress(values: { name: string; details: string; phone: string; city: string }) {
  return profileRequest('/addresses', 'POST', values);
}

export async function removeMyAddress(id: string) {
  return profileRequest(`/addresses/${id}`, 'DELETE');
}
