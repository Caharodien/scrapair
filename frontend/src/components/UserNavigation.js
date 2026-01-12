import React from 'react';
import { AppBar, Toolbar, Button, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RecyclingIcon from '@mui/icons-material/Recycling';
import LogoutIcon from '@mui/icons-material/Logout';
import { useUser } from '../context/UserContext';

const UserNavigation = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useUser();

  const handleHeaderClick = () => {
    // If user is logged in, navigate to their dashboard based on role
    if (isAuthenticated && user) {
      if (user.type === 'business') {
        navigate('/business/dashboard');
      } else if (user.type === 'recycler') {
        navigate('/recycler/dashboard');
      }
    } else {
      // If not logged in, go to landing page
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#2c3e50' }}>
      <Toolbar>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexGrow: 1,
            cursor: 'pointer',
            '&:hover': { opacity: 0.8 }
          }}
          onClick={handleHeaderClick}
        >
          <RecyclingIcon sx={{ fontSize: 32, color: '#27ae60' }} />
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>Scrapair</span>
        </Box>

        {isAuthenticated && user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <Typography sx={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>
                Welcome, {user.businessName || user.companyName || user.email}
              </Typography>
              <Typography sx={{ color: '#bdc3c7', fontSize: '12px', marginTop: '2px' }}>
                {user.type === 'business' ? 'Business Owner' : 'Recycler'}
              </Typography>
            </Box>
            <Button
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                backgroundColor: 'rgba(231, 76, 60, 0.2)',
                '&:hover': { backgroundColor: 'rgba(231, 76, 60, 0.3)' }
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default UserNavigation;
