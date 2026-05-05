'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useUsersStore } from '@/store/useUsersStore';
import { Box, Card, CardContent, Typography, Button, CircularProgress, Grid, Divider } from '@mui/material';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function UserDetailPage() {
  const params = useParams();
  const { currentUser: user, loading, error, fetchUserById } = useUsersStore();

  useEffect(() => {
    if (params.id) {
      fetchUserById(params.id as string);
    }
  }, [params.id, fetchUserById]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (error) return <Box sx={{ textAlign: 'center', mt: 10 }}><Typography color="error">{error}</Typography></Box>;
  if (!user) return <Box sx={{ textAlign: 'center', mt: 10 }}><Typography>User not found</Typography></Box>;

  return (
    <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
      <Button
        component={Link}
        href="/users"
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ mb: 3, borderRadius: 2, textTransform: 'none' }}
      >
        Back to Users
      </Button>
      
      <Card elevation={0} sx={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            {user.firstName} {user.lastName}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {user.role} at {user.company?.name}
          </Typography>
          
          <Divider sx={{ my: 3 }} />
          
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="overline" color="text.secondary">Contact Info</Typography>
              <Typography><strong>Email:</strong> {user.email}</Typography>
              <Typography><strong>Phone:</strong> {user.phone}</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="overline" color="text.secondary">Personal Info</Typography>
              <Typography><strong>Gender:</strong> {user.gender}</Typography>
              <Typography><strong>Age:</strong> {user.age}</Typography>
              <Typography><strong>Birth Date:</strong> {user.birthDate}</Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant="overline" color="text.secondary">Address</Typography>
              <Typography>
                {user.address?.address}, {user.address?.city}, {user.address?.state} {user.address?.postalCode}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
