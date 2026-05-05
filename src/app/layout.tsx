import type { Metadata } from 'next';
import Providers from '@/components/Providers';
import Header from '@/components/Header';
import { Box } from '@mui/material';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

export const metadata: Metadata = {
  title: 'Study Abroad Dashboard',
  description: 'Frontend Technical Assessment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning style={{ margin: 0, padding: 0, boxSizing: 'border-box', backgroundColor: '#f8fafc' }}>
        <AppRouterCacheProvider>
          <Providers>
            <Header />
            <Box component="main" sx={{ p: 3, minHeight: 'calc(100vh - 64px)' }}>
              {children}
            </Box>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
