import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BusinessIcon from '@mui/icons-material/Business';
import RecyclingIcon from '@mui/icons-material/Recycling';
import PaletteIcon from '@mui/icons-material/Palette';

const Home = () => {
  const navigate = useNavigate();

  const roles = [
    {
      icon: <BusinessIcon sx={{ fontSize: 60, color: '#27ae60' }} />,
      title: 'Business Owner',
      description: 'Post your excess materials and connect with recyclers',
      color: '#27ae60',
      path: '/business'
    },
    {
      icon: <RecyclingIcon sx={{ fontSize: 60, color: '#3498db' }} />,
      title: 'Recycler',
      description: 'Browse all available materials and find business partners',
      color: '#3498db',
      path: '/recycler'
    },
    {
      icon: <PaletteIcon sx={{ fontSize: 60, color: '#9b59b6' }} />,
      title: 'Artist',
      description: 'Discover curated materials for your creative projects',
      color: '#9b59b6',
      path: '/artist'
    }
  ];

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <Container>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', marginBottom: 6 }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', marginBottom: 2, color: '#2c3e50' }}>
            Welcome to Scrapair
          </Typography>
          <Typography variant="h6" sx={{ color: '#7f8c8d', marginBottom: 4 }}>
            Connecting Business Owners, Recyclers, and Artists through Sustainable Material Exchange
          </Typography>
        </Box>

        {/* Cards Section */}
        <Grid container spacing={3} sx={{ marginBottom: 6 }}>
          {roles.map((role, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderTop: `4px solid ${role.color}`,
                  boxShadow: 3,
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <Box sx={{ marginBottom: 2 }}>{role.icon}</Box>
                  <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                    {role.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 3 }}>
                    {role.description}
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: role.color,
                      marginTop: 'auto',
                      '&:hover': { backgroundColor: role.color, opacity: 0.9 }
                    }}
                    onClick={() => navigate(role.path)}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Features Section */}
        <Box sx={{ backgroundColor: 'white', padding: 4, borderRadius: 2, boxShadow: 2 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', marginBottom: 3, textAlign: 'center' }}>
            Why Choose Scrapair?
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ marginBottom: 1 }}>
                ✅ <strong>Sustainable:</strong> Reduce waste and promote recycling
              </Typography>
              <Typography variant="body1" sx={{ marginBottom: 1 }}>
                ✅ <strong>Easy to Use:</strong> Simple platform for connecting all parties
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ marginBottom: 1 }}>
                ✅ <strong>Cost-Effective:</strong> Save money on material sourcing
              </Typography>
              <Typography variant="body1">
                ✅ <strong>Creative Freedom:</strong> Artists get access to unique materials
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
