import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          throw new Error('Username and password are required');
        }

        try {
          const response = await axios.post(
            'https://dummyjson.com/auth/login',
            {
              username: credentials.username,
              password: credentials.password,
              expiresInMins: 60,
            },
            { headers: { 'Content-Type': 'application/json' } }
          );

          const user = response.data;

          if (user && user.token) {
            return {
              id:        String(user.id),
              name:      `${user.firstName} ${user.lastName}`,
              email:     user.email,
              image:     user.image,
              token:     user.token,
              username:  user.username,
              firstName: user.firstName,
              lastName:  user.lastName,
            };
          }

          return null;
        } catch (error: unknown) {
          if (axios.isAxiosError(error)) {
            throw new Error(
              error.response?.data?.message || 'Invalid credentials'
            );
          }
          throw new Error('Login failed. Please try again.');
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as { token?: string }).token;
        token.username    = (user as { username?: string }).username;
        token.firstName   = (user as { firstName?: string }).firstName;
        token.lastName    = (user as { lastName?: string }).lastName;
      }
      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      if (session.user) {
        (session.user as { username?: string }).username = token.username as string;
      }
      return session;
    },
  },

  pages: {
    signIn: '/login',
  },

  session: {
    strategy: 'jwt',
    maxAge:   60 * 60,
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
