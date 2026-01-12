import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Button,
  Typography,
  Grid
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import RecyclingIcon from '@mui/icons-material/Recycling';

const RoleSelectionPage = ({ mode = 'login' }) => {
  const navigate = useNavigate();

  const roles = [
    {
      role: 'business',
      icon: <BusinessIcon sx={{ fontSize: 80, color: '#27ae60' }} />,
      title: 'Business Owner',
      description: 'Post your excess materials and connect with recyclers',
      path: mode === 'login' ? '/auth/business/login' : '/auth/business/signup'
    },
    {
      role: 'recycler',
      icon: <RecyclingIcon sx={{ fontSize: 80, color: '#3498db' }} />,
      title: 'Recycler',
      description: 'Browse materials and connect with businesses',
      path: mode === 'login' ? '/auth/recycler/login' : '/auth/recycler/signup'
    }
  ];

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', marginBottom: 4 }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: '#2c3e50', marginBottom: 2 }}>
            Choose Your Role
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ fontSize: '16px' }}>
            Select your role to {mode === 'login' ? 'login' : 'create an account'}
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ marginBottom: 4 }}>
          {roles.map((role) => (
            <Grid item xs={12} sm={6} key={role.role}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: 3,
                  boxShadow: 2,
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: 6
                  }
                }}
                onClick={() => navigate(role.path)}
              >
                <CardContent sx={{ textAlign: 'center', width: '100%' }}>
                  <Box sx={{ marginBottom: 2 }}>{role.icon}</Box>
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                    {role.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 3 }}>
                    {role.description}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      backgroundColor: role.role === 'business' ? '#27ae60' : '#3498db',
                      fontWeight: 'bold',
                      '&:hover': {
                        backgroundColor: role.role === 'business' ? '#229954' : '#2980b9'
                      }
                    }}
                  >
                    {mode === 'login' ? 'Login' : 'Sign Up'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center' }}>
          <Button
            onClick={() => navigate('/')}
            sx={{ color: '#27ae60', fontWeight: 'bold' }}
          >
            ← Back to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default RoleSelectionPage;
