import { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { jwtDecode } from 'jwt-decode';
import { ROUTE_API_V1 } from '@/lib/api';

export const authOptions: NextAuthOptions = {
  providers: [
    // Send the submitted credentials to Route and build the local NextAuth user from its response.
    Credentials({
      name: 'userLogin',
      credentials: {
        email: {
          label: 'email',
          type: 'email',
          placeholder: 'example@example.com',
        },
        password: {
          label: 'password',
          type: 'password',
          placeholder: 'enter your password',
        },
      },
      async authorize(credentials) {
        try {
          const res = await fetch(
            `${ROUTE_API_V1}/auth/signin`,
            {
              method: 'POST',
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: { 'content-type': 'application/json' },
            },
          );
          const result = await res.json();
          if (!res.ok) {
            throw new Error(result.message);
          }

          const jwt: { id: string } = jwtDecode(result.token);

          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken: result.token,
          };
        } catch (err) {
          // return null;
          throw new Error((err as Error).message);
        }
      },
    }),
  ],

  callbacks: {
    jwt(param) {
      if (param.user) {
        param.token.routeToken = param.user?.accessToken;
        param.token.id = param.user?.id;
      }
      return param.token; // encrypted token
    },
    session({ token, session }) {
      session.id = token.id;
      return session;
    },
  },

  pages: {
    signIn: '/login',
  },
};

// npx auth secret --generate-secret
