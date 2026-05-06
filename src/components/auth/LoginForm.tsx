'use client';

import { useState, useCallback } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
  Chip,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Lock,
  Person,
  School,
} from '@mui/icons-material';

export default function LoginForm() {
  const router = useRouter();
  const { setUser } = useAuthStore();

  const [username, setUsername]         = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]               = useState('');
  const [loading, setLoading]           = useState(false);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);

    try {
      const result = await signIn('credentials', {
        username: username.trim(),
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid username or password. Try: emilys / emilyspass');
      } else {
        try {
          const res = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: username.trim(), password, expiresInMins: 60 }),
          });
          if (res.ok) {
            const data = await res.json();
            setUser(
              {
                id:        data.id,
                username:  data.username,
                email:     data.email,
                firstName: data.firstName,
                lastName:  data.lastName,
                gender:    data.gender,
                image:     data.image,
                token:     data.token,
              },
              data.token
            );
          }
        } catch {
          // NextAuth session is the source of truth; Zustand store is supplemental
        }

        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card elevation={0} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Box
        sx={{
          background: 'linear-gradient(90deg, #1565C0, #00ACC1)',
          p: 3,
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <School sx={{ fontSize: 48, mb: 1 }} />
        <Typography variant="h4" fontWeight={700}>
          Help Study Abroad
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.5 }}>
          Admin Dashboard
        </Typography>
      </Box>

      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Sign In to your account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            margin="normal"
            autoComplete="username"
            autoFocus
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person color="action" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            autoComplete="current-password"
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={togglePasswordVisibility} edge="end" size="small">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
          </Button>
        </Box>

        <Divider sx={{ my: 2 }}>
          <Chip label="Demo credentials" size="small" />
        </Divider>

        <Box sx={{ bgcolor: '#F0F4F8', borderRadius: 2, p: 2, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Username: <strong>emilys</strong> &nbsp;|&nbsp; Password:{' '}
            <strong>emilyspass</strong>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
