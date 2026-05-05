'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useProductsStore } from '@/store/useProductsStore';
import { Box, Card, CardContent, Typography, Button, CircularProgress, Grid, Divider, IconButton } from '@mui/material';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

export default function ProductDetailPage() {
  const params = useParams();
  const { currentProduct: product, loading, error, fetchProductById } = useProductsStore();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (params.id) {
      fetchProductById(params.id as string);
    }
  }, [params.id, fetchProductById]);

  const handleNextImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
    }
  };

  const handlePrevImage = () => {
    if (product?.images) {
      setCurrentImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (error) return <Box sx={{ textAlign: 'center', mt: 10 }}><Typography color="error">{error}</Typography></Box>;
  if (!product) return <Box sx={{ textAlign: 'center', mt: 10 }}><Typography>Product not found</Typography></Box>;

  return (
    <Box sx={{ maxWidth: '1000px', mx: 'auto' }}>
      <Button
        component={Link}
        href="/products"
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ mb: 3, borderRadius: 2, textTransform: 'none' }}
      >
        Back to Products
      </Button>

      <Card elevation={0} sx={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 3 }}>
        <Grid container>
          {/* Image Carousel */}
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4, bgcolor: '#f8fafc', position: 'relative' }}>
            {product.images && product.images.length > 1 && (
              <IconButton onClick={handlePrevImage} sx={{ position: 'absolute', left: 10 }}>
                <ArrowBackIosIcon />
              </IconButton>
            )}
            
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={product.images ? product.images[currentImageIndex] : product.thumbnail} 
              alt={product.title} 
              style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
            />
            
            {product.images && product.images.length > 1 && (
              <IconButton onClick={handleNextImage} sx={{ position: 'absolute', right: 10 }}>
                <ArrowForwardIosIcon />
              </IconButton>
            )}
          </Grid>
          
          {/* Product Details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="overline" color="primary" sx={{ fontWeight: 'bold' }}>
                {product.category}
              </Typography>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                {product.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
                  ${product.price}
                </Typography>
                <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', bgcolor: '#fef08a', px: 1, borderRadius: 1 }}>
                  ⭐ {product.rating}
                </Typography>
                {product.discountPercentage > 0 && (
                  <Typography variant="body2" color="error">
                    {product.discountPercentage}% OFF
                  </Typography>
                )}
              </Box>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {product.description}
              </Typography>
              
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="h6" gutterBottom>Specifications</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">Brand</Typography>
                  <Typography variant="body1">{product.brand || 'N/A'}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">Stock</Typography>
                  <Typography variant="body1">{product.stock} units</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">Weight</Typography>
                  <Typography variant="body1">{product.weight} kg</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">SKU</Typography>
                  <Typography variant="body1">{product.sku}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}
