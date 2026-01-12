import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Typography,
  Link
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import { userAuthAPI } from '../services/userAuth';
import { useUser } from '../context/UserContext';

const BusinessLoginPage = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        setError('Email and password are required');
        setLoading(false);
        return;
      }

      const response = await userAuthAPI.businessLogin(email, password);
      
      if (response.token && response.user) {
        login(response.user, response.token);
        navigate('/business/dashboard');
      }
    } catch (err) {
      setError(err.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        padding: '20px 0'
      }}
    >
      <Container maxWidth="sm">
        <Card sx={{ boxShadow: 3 }}>
          <CardContent sx={{ padding: 4 }}>
            {/* Header */}
            <Box sx={{ textAlign: 'center', marginBottom: 3 }}>
              <BusinessIcon sx={{ fontSize: 48, color: '#27ae60', marginBottom: 1 }} />
              <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                Business Owner Login
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Post your excess materials
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

            {/* Login Form */}
            <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                variant="outlined"
                fullWidth
                disabled={loading}
                autoFocus
              />

              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                variant="outlined"
                fullWidth
                disabled={loading}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#27ae60',
                  padding: '10px',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#229954' }
                }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
              </Button>
            </Box>

            {/* Sign Up Link */}
            <Box sx={{ marginTop: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="textSecondary">
                Don't have an account?{' '}
                <Link
                  onClick={() => navigate('/auth/business/signup')}
                  sx={{ color: '#27ae60', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Sign Up
                </Link>
              </Typography>
            </Box>

            {/* Back Link */}
            <Box sx={{ marginTop: 2, textAlign: 'center' }}>
              <Link
                onClick={() => navigate('/login')}
                sx={{ color: '#95a5a6', fontSize: '12px', cursor: 'pointer' }}
              >
                ← Back to Role Selection
              </Link>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default BusinessLoginPage;
