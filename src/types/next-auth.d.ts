import 'next-auth';
import 'next-auth/jwt';

// Extend the built-in NextAuth types to include our custom fields
// (accessToken, username) so TypeScript doesn't complain.

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    user?: {
      name?:     string | null;
      email?:    string | null;
      image?:    string | null;
      username?: string;
    };
  }

  interface User {
    token?:     string;
    username?:  string;
    firstName?: string;
    lastName?:  string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string;
    username?:    string;
    firstName?:   string;
    lastName?:    string;
  }
}
