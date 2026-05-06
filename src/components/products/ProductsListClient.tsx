'use client';

import { useEffect, useState, useCallback, useMemo, memo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import useProductsStore from '@/store/productsStore';
import { Product } from '@/types';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Rating,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Pagination,
  InputAdornment,
  CircularProgress,
  Alert,
  SelectChangeEvent,
  Skeleton,
} from '@mui/material';
import { Search, ShoppingBag } from '@mui/icons-material';

const ProductCard = memo(function ProductCard({
  product,
  onClick,
}: {
  product: Product;
  onClick: (id: number) => void;
}) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={() => onClick(product.id)} sx={{ flex: 1 }}>
        <Box sx={{ position: 'relative', width: '100%', height: 180, bgcolor: '#f9f9f9' }}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
            style={{ objectFit: 'contain', padding: '8px' }}
          />
        </Box>
        <CardContent>
          <Typography
            variant="body1"
            fontWeight={600}
            gutterBottom
            sx={{
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {product.title}
          </Typography>

          <Chip
            label={product.category}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ mb: 1 }}
          />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <Rating value={product.rating} precision={0.1} size="small" readOnly />
            <Typography variant="caption" color="text.secondary">
              ({product.rating})
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={700} color="primary">
              ${product.price.toFixed(2)}
            </Typography>
            {product.discountPercentage > 0 && (
              <Chip
                label={`-${product.discountPercentage.toFixed(0)}%`}
                size="small"
                color="error"
              />
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
});

export default function ProductsListClient() {
  const router = useRouter();
  const {
    products,
    total,
    currentPage,
    limit,
    searchQuery,
    selectedCategory,
    categories,
    categoriesLoading,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    setSearchQuery,
    setSelectedCategory,
  } = useProductsStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    fetchCategories();
    fetchProducts(currentPage, searchQuery, selectedCategory);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== searchQuery) {
        setSearchQuery(localSearch);
        if (localSearch.trim() && selectedCategory) {
          setSelectedCategory('');
        }
        fetchProducts(1, localSearch, localSearch.trim() ? '' : selectedCategory);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [localSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);

  const handlePageChange = useCallback(
    (_: React.ChangeEvent<unknown>, page: number) => {
      fetchProducts(page, searchQuery, selectedCategory);
    },
    [fetchProducts, searchQuery, selectedCategory]
  );

  const handleCategoryChange = useCallback(
    (e: SelectChangeEvent<string>) => {
      const cat = e.target.value;
      setSelectedCategory(cat);
      if (cat && localSearch.trim()) {
        setLocalSearch('');
        setSearchQuery('');
      }
      fetchProducts(1, cat ? '' : localSearch, cat);
    },
    [fetchProducts, localSearch, setSelectedCategory, setSearchQuery]
  );

  const handleViewProduct = useCallback(
    (id: number) => router.push(`/dashboard/products/${id}`),
    [router]
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
        <ShoppingBag color="secondary" sx={{ fontSize: 32 }} />
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Products
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {total} total products
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mb: 3,
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        <TextField
          placeholder="Search products…"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search color="action" />
              </InputAdornment>
            ),
          }}
        />

        <FormControl sx={{ minWidth: 200 }} size="small">
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Category"
            onChange={handleCategoryChange}
            disabled={categoriesLoading}
          >
            <MenuItem value="">
              <em>All Categories</em>
            </MenuItem>
            {categoriesLoading
              ? [1, 2, 3].map((i) => (
                  <MenuItem key={i} disabled>
                    <Skeleton width={120} />
                  </MenuItem>
                ))
              : categories.map((cat) => (
                  <MenuItem key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </MenuItem>
                ))}
          </Select>
        </FormControl>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      ) : products.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography color="text.secondary">No products found.</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} onClick={handleViewProduct} />
            </Grid>
          ))}
        </Grid>
      )}

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Box>
  );
}
