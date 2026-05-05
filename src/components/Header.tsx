'use client';

import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  return (
    <AppBar position="static" color="primary" elevation={1} sx={{ borderBottom: '1px solid rgba(0,0,0,0.12)' }}>
      <Toolbar sx={{ px: { xs: 2, sm: 4 } }}>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 0.3 }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
            StudyAbroadHelp Dashboard
          </Link>
        </Typography>
        {session ? (
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Button color="inherit" component={Link} href="/users" sx={{ borderRadius: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' } }}>
              Users
            </Button>
            <Button color="inherit" component={Link} href="/products" sx={{ borderRadius: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' } }}>
              Products
            </Button>
            <Button color="inherit" onClick={handleLogout} variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.6)', borderRadius: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: 'white' } }}>
              Logout
            </Button>
          </Box>
        ) : (
          <Button color="inherit" component={Link} href="/login">
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
