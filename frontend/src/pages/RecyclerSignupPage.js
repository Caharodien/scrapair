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
import RecyclingIcon from '@mui/icons-material/Recycling';
import { userAuthAPI } from '../services/userAuth';
import { useUser } from '../context/UserContext';

const RecyclerSignupPage = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    specialization: ''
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
    if (!formData.companyName || !formData.email || !formData.password || !formData.phone) {
      setError('All required fields must be filled');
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
      const response = await userAuthAPI.recyclerSignup({
        companyName: formData.companyName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        specialization: formData.specialization
      });

      if (response.token && response.user) {
        login(response.user, response.token);
        navigate('/recycler/dashboard');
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
              <RecyclingIcon sx={{ fontSize: 48, color: '#3498db', marginBottom: 1 }} />
              <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                Recycler Sign Up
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
                label="Company Name"
                name="companyName"
                value={formData.companyName}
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
                label="Specialization (Optional)"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                disabled={loading}
                placeholder="e.g., Metals, Plastics, etc."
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
                  backgroundColor: '#3498db',
                  padding: '10px',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#2980b9' }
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
                  onClick={() => navigate('/auth/recycler/login')}
                  sx={{ color: '#3498db', fontWeight: 'bold', cursor: 'pointer' }}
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

export default RecyclerSignupPage;
