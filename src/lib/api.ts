

const configuredBaseUrl = process.env.ROUTE_API_BASE_URL;

export const ROUTE_API_BASE_URL = (
  configuredBaseUrl || 'https://ecommerce.routemisr.com/api'
).replace(/\/+$/, '');

export const ROUTE_API_V1 = `${ROUTE_API_BASE_URL}/v1`;
export const ROUTE_API_V2 = `${ROUTE_API_BASE_URL}/v2`;
