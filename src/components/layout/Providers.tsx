'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { SessionProvider } from 'next-auth/react';
import theme from '@/lib/theme';

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * AppRouterCacheProvider is REQUIRED when using MUI with the Next.js App Router.
 * Without it, emotion's style injection creates hydration mismatches and a style
 * flash on first load. It must be the outermost wrapper.
 *
 * Wrap order: AppRouterCacheProvider → SessionProvider → ThemeProvider → children
 */
export default function Providers({ children }: ProvidersProps) {
  return (
    <AppRouterCacheProvider>
      <SessionProvider>
        <ThemeProvider theme={theme}>
          {/* CssBaseline normalises browser default styles across all browsers */}
          <CssBaseline />
          {children}
        </ThemeProvider>
      </SessionProvider>
    </AppRouterCacheProvider>
  );
}
