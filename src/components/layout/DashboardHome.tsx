'use client';

import { useEffect, useState, memo } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
} from '@mui/material';
import { People, ShoppingBag, TrendingUp, Star } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/apiClient';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
  bgColor: string;
}

const StatCard = memo(function StatCard({ icon, label, value, color, bgColor }: StatCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {label}
            </Typography>
            <Typography variant="h4" fontWeight={700} color={color}>
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: bgColor,
              borderRadius: '50%',
              width: 56,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
});

interface DashboardHomeProps {
  userName: string;
}

export default function DashboardHome({ userName }: DashboardHomeProps) {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers:    0,
    totalProducts: 0,
    avgRating:     '0',
    categories:    0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [usersRes, productsRes, categoriesRes] = await Promise.all([
          apiClient.get('/users?limit=1'),
          apiClient.get('/products?limit=1'),
          apiClient.get('/products/categories'),
        ]);

        const firstPageRes = await apiClient.get('/products?limit=30');
        const products = firstPageRes.data.products;
        const avg = products.reduce(
          (sum: number, p: { rating: number }) => sum + p.rating, 0
        ) / products.length;

        setStats({
          totalUsers:    usersRes.data.total,
          totalProducts: productsRes.data.total,
          avgRating:     avg.toFixed(1),
          categories:    Array.isArray(categoriesRes.data) ? categoriesRes.data.length : 0,
        });
      } catch {
        // Stats stay at 0 if API fails
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const cards = [
    {
      icon:    <People />,
      label:   'Total Users',
      value:   loading ? '…' : stats.totalUsers,
      color:   '#1565C0',
      bgColor: '#E3EFFD',
    },
    {
      icon:    <ShoppingBag />,
      label:   'Total Products',
      value:   loading ? '…' : stats.totalProducts,
      color:   '#2E7D32',
      bgColor: '#E8F5E9',
    },
    {
      icon:    <Star />,
      label:   'Avg. Product Rating',
      value:   loading ? '…' : `${stats.avgRating} / 5`,
      color:   '#ED6C02',
      bgColor: '#FFF3E0',
    },
    {
      icon:    <TrendingUp />,
      label:   'Product Categories',
      value:   loading ? '…' : stats.categories,
      color:   '#00ACC1',
      bgColor: '#E0F7FA',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome back, {userName.split(' ')[0]} 👋
        </Typography>
        <Typography color="text.secondary">
          Here&apos;s a quick overview of your data.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {cards.map((card) => (
              <Grid item xs={12} sm={6} lg={3} key={card.label}>
                <StatCard {...card} />
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Manage Users
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  View, search, and browse user profiles with full details.
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => router.push('/dashboard/users')}
                >
                  Go to Users
                </Button>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Browse Products
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Explore products with category filters, search, and pagination.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => router.push('/dashboard/products')}
                >
                  Go to Products
                </Button>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
}
