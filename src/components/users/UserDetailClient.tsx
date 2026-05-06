'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useUsersStore from '@/store/usersStore';
import {
  Box,
  Typography,
  Avatar,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Divider,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  ArrowBack,
  Email,
  Phone,
  Business,
  LocationOn,
  Bloodtype,
  Cake,
  School,
} from '@mui/icons-material';

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, py: 1 }}>
      <Box sx={{ color: 'primary.main', mt: 0.25 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={500}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

interface UserDetailClientProps {
  userId: number;
}

export default function UserDetailClient({ userId }: UserDetailClientProps) {
  const router = useRouter();
  const { selectedUser, loading, error, fetchUserById, clearSelectedUser } = useUsersStore();

  useEffect(() => {
    fetchUserById(userId);
    return () => clearSelectedUser();
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !selectedUser) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'User not found.'}
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => router.back()}>
          Back to Users
        </Button>
      </Box>
    );
  }

  const u = selectedUser;

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push('/dashboard/users')}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'center', sm: 'flex-start' },
              gap: 3,
            }}
          >
            <Avatar
              src={u.image}
              alt={u.firstName}
              sx={{ width: 100, height: 100, border: '3px solid', borderColor: 'primary.main' }}
            />
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography variant="h4" fontWeight={700}>
                {u.firstName} {u.lastName}
              </Typography>
              <Typography color="text.secondary" gutterBottom>
                @{u.username}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
                <Chip label={u.gender} color={u.gender === 'male' ? 'primary' : 'secondary'} size="small" />
                <Chip label={u.role} color="default" size="small" />
                <Chip label={`Age ${u.age}`} variant="outlined" size="small" />
                <Chip label={u.bloodGroup} color="error" size="small" variant="outlined" />
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Contact Information
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Email fontSize="small" />} label="Email" value={u.email} />
              <InfoRow icon={<Phone fontSize="small" />} label="Phone" value={u.phone} />
              <InfoRow
                icon={<LocationOn fontSize="small" />}
                label="Address"
                value={`${u.address.address}, ${u.address.city}, ${u.address.state} ${u.address.postalCode}`}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Personal Details
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Cake fontSize="small" />} label="Birth Date" value={u.birthDate} />
              <InfoRow icon={<School fontSize="small" />} label="University" value={u.university} />
              <InfoRow
                icon={<Bloodtype fontSize="small" />}
                label="Physical"
                value={`${u.height} cm · ${u.weight} kg · ${u.eyeColor} eyes · ${u.hair.color} ${u.hair.type} hair`}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Company
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Business fontSize="small" />} label="Company" value={u.company.name} />
              <InfoRow icon={<Business fontSize="small" />} label="Department" value={u.company.department} />
              <InfoRow icon={<Business fontSize="small" />} label="Title" value={u.company.title} />
              <InfoRow
                icon={<LocationOn fontSize="small" />}
                label="Office"
                value={`${u.company.address.address}, ${u.company.address.city}`}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Banking
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Business fontSize="small" />} label="Card Type" value={u.bank.cardType} />
              <InfoRow icon={<Business fontSize="small" />} label="Currency" value={u.bank.currency} />
              <InfoRow
                icon={<Business fontSize="small" />}
                label="Card Number"
                value={`**** **** **** ${u.bank.cardNumber.slice(-4)}`}
              />
              <InfoRow icon={<Business fontSize="small" />} label="Expires" value={u.bank.cardExpire} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
