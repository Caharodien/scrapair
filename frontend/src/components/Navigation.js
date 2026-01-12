import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RecyclingIcon from '@mui/icons-material/Recycling';

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#2c3e50' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <RecyclingIcon sx={{ fontSize: 32, color: '#27ae60' }} />
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>Scrapair</span>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" onClick={() => navigate('/')} sx={{ fontSize: '14px' }}>
            Home
          </Button>
          <Button 
            color="inherit" 
            onClick={() => navigate('/business')} 
            sx={{ 
              fontSize: '14px',
              backgroundColor: 'rgba(39, 174, 96, 0.2)',
              '&:hover': { backgroundColor: 'rgba(39, 174, 96, 0.3)' }
            }}
          >
            Business Owner
          </Button>
          <Button 
            color="inherit" 
            onClick={() => navigate('/recycler')} 
            sx={{ 
              fontSize: '14px',
              backgroundColor: 'rgba(52, 152, 219, 0.2)',
              '&:hover': { backgroundColor: 'rgba(52, 152, 219, 0.3)' }
            }}
          >
            Recycler
          </Button>
          <Button 
            color="inherit" 
            onClick={() => navigate('/artist')} 
            sx={{ 
              fontSize: '14px',
              backgroundColor: 'rgba(155, 89, 182, 0.2)',
              '&:hover': { backgroundColor: 'rgba(155, 89, 182, 0.3)' }
            }}
          >
            Artist
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
