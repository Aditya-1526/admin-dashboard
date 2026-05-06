'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import useProductsStore from '@/store/productsStore';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Divider,
  CircularProgress,
  Alert,
  Rating,
  LinearProgress,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  ArrowBack,
  ChevronLeft,
  ChevronRight,
  LocalShipping,
  AssignmentReturn,
  VerifiedUser,
  Inventory,
} from '@mui/icons-material';

interface ProductDetailClientProps {
  productId: number;
}

export default function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const router = useRouter();
  const { selectedProduct, loading, error, fetchProductById, clearSelectedProduct } =
    useProductsStore();

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    fetchProductById(productId);
    return () => clearSelectedProduct();
  }, [productId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setActiveImage(0);
  }, [selectedProduct?.id]);

  const handlePrevImage = useCallback(() => {
    setActiveImage((prev) =>
      prev === 0 ? (selectedProduct?.images.length ?? 1) - 1 : prev - 1
    );
  }, [selectedProduct?.images.length]);

  const handleNextImage = useCallback(() => {
    setActiveImage((prev) =>
      prev === (selectedProduct?.images.length ?? 1) - 1 ? 0 : prev + 1
    );
  }, [selectedProduct?.images.length]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !selectedProduct) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Product not found.'}
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => router.back()}>
          Back to Products
        </Button>
      </Box>
    );
  }

  const p = selectedProduct;
  const discountedPrice = p.price * (1 - p.discountPercentage / 100);

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push('/dashboard/products')}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Card>
            <Box sx={{ position: 'relative', bgcolor: '#f9f9f9', height: 340 }}>
              <Image
                src={p.images[activeImage] || p.thumbnail}
                alt={p.title}
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                style={{ objectFit: 'contain', padding: '16px' }}
                priority
              />
              {p.images.length > 1 && (
                <>
                  <IconButton
                    onClick={handlePrevImage}
                    sx={{
                      position: 'absolute',
                      left: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.85)',
                      zIndex: 1,
                    }}
                    size="small"
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    onClick={handleNextImage}
                    sx={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.85)',
                      zIndex: 1,
                    }}
                    size="small"
                  >
                    <ChevronRight />
                  </IconButton>
                </>
              )}
            </Box>

            {p.images.length > 1 && (
              <Box sx={{ display: 'flex', gap: 1, p: 1.5, overflowX: 'auto' }}>
                {p.images.map((img, idx) => (
                  <Box
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    sx={{
                      position: 'relative',
                      width: 60,
                      height: 60,
                      flexShrink: 0,
                      borderRadius: 1,
                      border: '2px solid',
                      borderColor: idx === activeImage ? 'primary.main' : 'transparent',
                      cursor: 'pointer',
                      bgcolor: '#f9f9f9',
                      overflow: 'hidden',
                      '&:hover': { borderColor: 'primary.light' },
                    }}
                  >
                    <Image
                      src={img}
                      alt={`${p.title} ${idx + 1}`}
                      fill
                      sizes="60px"
                      style={{ objectFit: 'contain', padding: '4px' }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Card>
        </Grid>

        <Grid item xs={12} md={7}>
          <Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1.5 }}>
              <Chip label={p.category} color="primary" size="small" />
              {p.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" variant="outlined" />
              ))}
            </Box>

            <Typography variant="h4" fontWeight={700} gutterBottom>
              {p.title}
            </Typography>

            <Typography color="text.secondary" gutterBottom>
              by <strong>{p.brand}</strong> · SKU: {p.sku}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Rating value={p.rating} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary">
                {p.rating} / 5 ({p.reviews.length} reviews)
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Typography variant="h4" fontWeight={700} color="primary">
                ${discountedPrice.toFixed(2)}
              </Typography>
              {p.discountPercentage > 0 && (
                <>
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{ textDecoration: 'line-through' }}
                  >
                    ${p.price.toFixed(2)}
                  </Typography>
                  <Chip
                    label={`Save ${p.discountPercentage.toFixed(0)}%`}
                    color="error"
                    size="small"
                  />
                </>
              )}
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Stock: {p.stock} units · {p.availabilityStatus}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={Math.min((p.stock / 100) * 100, 100)}
                sx={{ height: 6, borderRadius: 3 }}
              />
            </Box>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {p.description}
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {[
                { icon: <LocalShipping fontSize="small" />, label: 'Shipping',   value: p.shippingInformation },
                { icon: <AssignmentReturn fontSize="small" />, label: 'Returns', value: p.returnPolicy },
                { icon: <VerifiedUser fontSize="small" />, label: 'Warranty',    value: p.warrantyInformation },
                { icon: <Inventory fontSize="small" />, label: 'Min. Order',     value: `${p.minimumOrderQuantity} units` },
              ].map((info) => (
                <Grid item xs={12} sm={6} key={info.label}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <Box sx={{ color: 'primary.main', mt: 0.25 }}>{info.icon}</Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        {info.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={500}>
                        {info.value}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Card variant="outlined" sx={{ p: 2 }}>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                Dimensions & Weight
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {p.dimensions.width} × {p.dimensions.height} × {p.dimensions.depth} cm ·{' '}
                {p.weight} kg
              </Typography>
            </Card>
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Customer Reviews ({p.reviews.length})
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                {p.reviews.map((review, idx) => (
                  <Grid item xs={12} sm={6} md={4} key={idx}>
                    <Card variant="outlined" sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                          {review.reviewerName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {review.reviewerName}
                          </Typography>
                          <Rating value={review.rating} size="small" readOnly />
                        </Box>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {review.comment}
                      </Typography>
                      <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: 'block' }}>
                        {new Date(review.date).toLocaleDateString()}
                      </Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
