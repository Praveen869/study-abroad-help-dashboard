'use client';

import { Box, Typography, Button, Paper } from '@mui/material';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

export default function Home() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', mt: 8 }}>
      <Paper elevation={0} sx={{ p: 6, textAlign: 'center', maxWidth: 600, border: '1px solid rgba(0,0,0,0.1)', borderRadius: 2 }}>
        <Typography variant="h3" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
          StudyAbroad Portal
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          Welcome to the frontend technical assessment. This dashboard allows you to manage users and view products.
        </Typography>
        
        {session ? (
          <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" size="large" component={Link} href="/users">
              Go to Users
            </Button>
            <Button variant="outlined" size="large" component={Link} href="/products">
              Go to Products
            </Button>
          </Box>
        ) : (
          <Box sx={{ mt: 4 }}>
            <Button variant="contained" size="large" component={Link} href="/login">
              Login as Admin
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
