'use client';

import { useEffect, useState, useCallback, memo } from 'react';
import { useProductsStore } from '@/store/useProductsStore';
import { 
  Box, Typography, Grid, Card, CardContent, CardMedia, 
  TablePagination, TextField, CircularProgress, MenuItem, Select, FormControl, InputLabel, Button
} from '@mui/material';
import Link from 'next/link';

// Memoized Product Card to prevent re-renders when list changes
const ProductCard = memo(({ product }: { product: { id: number; thumbnail: string; title: string; category: string; price: number; rating: number; [key: string]: unknown } }) => (
  <Card
    elevation={0}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid rgba(0,0,0,0.08)',
      borderRadius: 3,
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      '&:hover': {
        transform: 'scale(1.02)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      },
    }}
  >
    <CardMedia
      component="img"
      height="200"
      image={product.thumbnail}
      alt={product.title}
      sx={{ objectFit: 'contain', p: 2, bgcolor: '#fff' }}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography gutterBottom variant="h6" component="div" noWrap title={product.title}>
        {product.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Category: {product.category}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
          ${product.price}
        </Typography>
        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
          ⭐ {product.rating}
        </Typography>
      </Box>
      <Button
        component={Link}
        href={`/products/${product.id}`}
        variant="contained"
        fullWidth
        sx={{ mt: 2, borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
      >
        View Details
      </Button>
    </CardContent>
  </Card>
));
ProductCard.displayName = 'ProductCard';

export default function ProductsPage() {
  const { products, total, loading, categories, fetchProducts, fetchCategories } = useProductsStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Debounce search and handle filters
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(page * rowsPerPage, rowsPerPage, searchTerm, category);
    }, 500);
    return () => clearTimeout(timer);
  }, [page, rowsPerPage, searchTerm, category, fetchProducts]);

  const handleChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>Products</Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <TextField 
          label="Search Products" 
          variant="outlined" 
          size="small" 
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCategory('all'); // Clear category when searching as API doesn't support both
            setPage(0);
          }}
          sx={{ flexGrow: 1, minWidth: '250px' }}
        />
        
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => {
              setCategory(e.target.value);
              setSearchTerm(''); // Clear search when filtering by category
              setPage(0);
            }}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
          <CircularProgress />
        </Box>
      ) : products.length === 0 ? (
        <Typography sx={{ textAlign: 'center', my: 10 }}>No products found.</Typography>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}

      <TablePagination
        rowsPerPageOptions={[10, 20, 30]}
        component="div"
        count={total}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ mt: 4 }}
      />
    </Box>
  );
}
