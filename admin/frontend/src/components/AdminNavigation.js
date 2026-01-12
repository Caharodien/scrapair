import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SecurityIcon from '@mui/icons-material/Security';
import LogoutIcon from '@mui/icons-material/Logout';
import { adminAPI } from '../services/adminApi';

const AdminNavigation = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('adminToken');

  const handleLogout = () => {
    adminAPI.logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#2c3e50' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1, cursor: 'pointer' }} onClick={() => isLoggedIn && navigate('/admin/dashboard')}>
          <SecurityIcon sx={{ fontSize: 32, color: '#27ae60' }} />
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>Scrapair Admin</span>
        </Box>
        {isLoggedIn && (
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
        )}
      </Toolbar>
    </AppBar>
  );
};

export default AdminNavigation;
