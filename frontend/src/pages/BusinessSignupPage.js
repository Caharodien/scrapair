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

const BusinessSignupPage = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.businessName || !formData.email || !formData.password || !formData.phone) {
      setError('All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await userAuthAPI.businessSignup({
        businessName: formData.businessName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone
      });

      if (response.token && response.user) {
        login(response.user, response.token);
        navigate('/business/dashboard');
      }
    } catch (err) {
      setError(err.error || 'Signup failed. Please try again.');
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
                Business Owner Sign Up
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Create your account
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

            {/* Signup Form */}
            <Box component="form" onSubmit={handleSignup} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Business Name"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                disabled={loading}
                autoFocus
              />

              <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                disabled={loading}
              />

              <TextField
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                disabled={loading}
              />

              <TextField
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                disabled={loading}
                helperText="At least 6 characters"
              />

              <TextField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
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
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign Up'}
              </Button>
            </Box>

            {/* Login Link */}
            <Box sx={{ marginTop: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="textSecondary">
                Already have an account?{' '}
                <Link
                  onClick={() => navigate('/auth/business/login')}
                  sx={{ color: '#27ae60', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Login
                </Link>
              </Typography>
            </Box>

            {/* Back Link */}
            <Box sx={{ marginTop: 2, textAlign: 'center' }}>
              <Link
                onClick={() => navigate('/signup')}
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

export default BusinessSignupPage;
