import LoginForm from '@/components/auth/LoginForm';
import { Box, Container } from '@mui/material';

export const metadata = { title: 'Login – Help Study Abroad' };

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1565C0 0%, #003C8F 50%, #00ACC1 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <LoginForm />
      </Container>
    </Box>
  );
}
