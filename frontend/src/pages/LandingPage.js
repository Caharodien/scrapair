import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Stack,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BusinessIcon from '@mui/icons-material/Business';
import RecyclingIcon from '@mui/icons-material/Recycling';
import PaletteIcon from '@mui/icons-material/Palette';
import NatureIcon from '@mui/icons-material/Nature';
import GroupsIcon from '@mui/icons-material/Groups';
import SavingsIcon from '@mui/icons-material/Savings';

const LandingPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navItems = ['Features', 'About', 'Contact'];

  const benefits = [
    { title: 'Sustainable', desc: 'Reduce waste and promote environmental responsibility.', icon: <NatureIcon color="success" /> },
    { title: 'Community-Driven', desc: 'Part of a growing sustainable network.', icon: <GroupsIcon color="success" /> },
    { title: 'Cost-Effective', desc: 'Save money on material sourcing and disposal.', icon: <SavingsIcon color="success" /> },
    { title: 'Creative Freedom', desc: 'Artists access unique, high-quality materials.', icon: <PaletteIcon color="success" /> },
  ];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#fdfdfd' }}>
      {/* Navigation */}
      <AppBar position="sticky" elevation={0} sx={{ backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #eee' }}>
        <Container>
          <Toolbar sx={{ justifyContent: 'space-between', px: '0 !important' }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <RecyclingIcon sx={{ color: '#27ae60', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#2c3e50', letterSpacing: '-0.5px' }}>
                Scrapair
              </Typography>
            </Stack>
            {!isMobile && (
              <Stack direction="row" spacing={4}>
                {navItems.map((item) => (
                  <Typography key={item} variant="body2" sx={{ color: '#636e72', fontWeight: 600, cursor: 'pointer', '&:hover': { color: '#27ae60' } }}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            )}
            <Button variant="contained" disableElevation onClick={() => navigate('/login')} sx={{ borderRadius: '8px', textTransform: 'none', px: 3, backgroundColor: '#27ae60' }}>
              Get Started
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #27ae60 0%, #11998e 100%)', 
        color: 'white', 
        pt: { xs: 10, md: 15 }, 
        pb: { xs: 10, md: 15 }, 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Container maxWidth="md">
          <Typography variant={isMobile ? "h3" : "h1"} sx={{ fontWeight: 800, mb: 3, lineHeight: 1.2 }}>
            The Future of <span style={{ color: '#a8e6cf' }}>Sustainable</span> Material Exchange
          </Typography>
          <Typography variant="h6" sx={{ mb: 5, opacity: 0.9, fontWeight: 400, maxWidth: '700px', mx: 'auto' }}>
            Connecting business owners with recyclers and artists to turn excess materials into valuable assets.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              sx={{ py: 2, px: 4, borderRadius: '12px', backgroundColor: 'white', color: '#27ae60', fontWeight: 'bold', '&:hover': { backgroundColor: '#f8f9fa' } }}
              onClick={() => navigate('/signup')}
            >
              Join the Movement
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{ py: 2, px: 4, borderRadius: '12px', borderColor: 'white', color: 'white', fontWeight: 'bold', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'white' } }}
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Roles Section */}
      <Container sx={{ py: 12 }}>
        <Typography variant="overline" sx={{ display: 'block', textAlign: 'center', color: '#27ae60', fontWeight: 700, mb: 1 }}>
          Who is Scrapair for?
        </Typography>
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 8, color: '#2c3e50' }}>
          Three Communities, One Goal
        </Typography>

        <Grid container spacing={4}>
          {[
            { title: 'Business Owners', icon: <BusinessIcon />, color: '#27ae60', text: 'Post excess materials and connect with partners who can put them to better use.' },
            { title: 'Recyclers', icon: <RecyclingIcon />, color: '#3498db', text: 'Source raw materials directly from local businesses and optimize your supply chain.' },
            { title: 'Artists', icon: <PaletteIcon />, color: '#9b59b6', text: 'Find unique textures and high-quality scraps for your next creative masterpiece.' }
          ].map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ 
                height: '100%', 
                borderRadius: '24px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease-in-out',
                '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }
              }}>
                <CardContent sx={{ p: 5, textAlign: 'center' }}>
                  <Avatar sx={{ bgcolor: `${item.color}15`, color: item.color, width: 80, height: 80, mx: 'auto', mb: 3 }}>
                    {React.cloneElement(item.icon, { sx: { fontSize: 40 } })}
                  </Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>{item.title}</Typography>
                  <Typography variant="body1" color="textSecondary" sx={{ lineHeight: 1.7 }}>
                    {item.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Benefits Section */}
      <Box sx={{ backgroundColor: '#f8fafc', py: 12 }}>
        <Container>
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 4, color: '#2c3e50' }}>
                Why industry leaders <br /> choose Scrapair
              </Typography>
              <Typography variant="body1" sx={{ color: '#636e72', mb: 4, fontSize: '1.1rem' }}>
                We provide the digital infrastructure to turn linear waste into circular wealth. Join thousands of users making the planet greener.
              </Typography>
              <Button variant="text" sx={{ color: '#27ae60', fontWeight: 700, p: 0 }}>
                Learn more about our mission &rarr;
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid container spacing={3}>
                {benefits.map((benefit, i) => (
                  <Grid item xs={12} sm={6} key={i}>
                    <Stack spacing={1} sx={{ p: 3, bgcolor: 'white', borderRadius: '16px', height: '100%' }}>
                      {benefit.icon}
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{benefit.title}</Typography>
                      <Typography variant="body2" color="textSecondary">{benefit.desc}</Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Footer Section */}
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Card sx={{ 
            p: 6, 
            borderRadius: '32px', 
            background: '#2c3e50', 
            color: 'white',
            boxShadow: '0 20px 40px rgba(44, 62, 80, 0.3)'
          }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
              Ready to start exchanging?
            </Typography>
            <Typography sx={{ mb: 4, opacity: 0.8 }}>
              Create your account in less than 2 minutes and join the ecosystem.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button 
                variant="contained" 
                size="large" 
                onClick={() => navigate('/signup')}
                sx={{ bgcolor: '#27ae60', '&:hover': { bgcolor: '#219150' }, px: 4, borderRadius: '10px' }}
              >
                Sign Up Now
              </Button>
            </Stack>
          </Card>
        </Container>
      </Box>

      {/* Simple Footer */}
      <Box sx={{ py: 4, textAlign: 'center', borderTop: '1px solid #eee' }}>
        <Typography variant="caption" color="textSecondary">
          © {new Date().getFullYear()} Scrapair Inc. All rights reserved. Made for a sustainable future.
        </Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;