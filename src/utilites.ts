import { decode } from 'next-auth/jwt';
import { cookies } from 'next/headers';

export async function getMyToken() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const cookieNames = [
    '__Secure-next-auth.session-token',
    'next-auth.session-token',
  ];

  const sessionCookie = cookieNames
    .map((name) => {
      const exactCookie = cookieStore.get(name)?.value;
      if (exactCookie) return exactCookie;

      const chunks = allCookies
        .filter((cookie) => cookie.name.startsWith(`${name}.`))
        .sort((first, second) => {
          const firstIndex = Number(first.name.slice(name.length + 1));
          const secondIndex = Number(second.name.slice(name.length + 1));
          return firstIndex - secondIndex;
        });

      return chunks.length ? chunks.map((chunk) => chunk.value).join('') : undefined;
    })
    .find(Boolean);

  const secret = process.env.NEXTAUTH_SECRET;
  if (!sessionCookie || !secret) return null;

  try {
    const decodedToken = await decode({ token: sessionCookie, secret });
    return typeof decodedToken?.routeToken === 'string'
      ? decodedToken.routeToken
      : null;
  } catch (error) {
    console.error('Unable to read the authenticated Route token:', error);
    return null;
  }
}
