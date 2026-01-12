import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, CircularProgress, Alert } from '@mui/material';
import MaterialCard from '../components/MaterialCard';
import { useUser } from '../context/UserContext';
import { materialAPI } from '../services/api';

const RecyclerDashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useUser();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Redirect if not authenticated or not a recycler user
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.type !== 'recycler')) {
      navigate('/business/dashboard');
    }
  }, [isAuthenticated, user, authLoading, navigate]);

  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.type === 'recycler') {
      fetchMaterials();
    }
  }, [authLoading, isAuthenticated, user]);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const response = await materialAPI.getAllMaterials();
      setMaterials(response.data || []);
      setError('');
    } catch (err) {
      setError(err.error || 'Failed to load materials');
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

  const handleContact = (material) => {
    alert(`Contact: ${material.contactEmail}\n\nBusiness: ${material.businessName}`);
    // Future: Open a chat modal or email client
  };

  if (authLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <Container>
        <Box sx={{ marginBottom: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', marginBottom: 1, color: '#2c3e50' }}>
            Welcome, {user?.companyName || user?.email}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Browse all available materials from businesses
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ marginBottom: 3 }}>{error}</Alert>}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
            <CircularProgress />
          </Box>
        ) : materials.length === 0 ? (
          <Alert severity="info">
            No materials available yet. Check back soon!
          </Alert>
        ) : (
          <Box>
            <Typography variant="h6" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
              Available Materials ({materials.length})
            </Typography>
            {materials.map(material => (
              <MaterialCard
                key={material.id}
                material={material}
                onContact={handleContact}
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default RecyclerDashboard;
