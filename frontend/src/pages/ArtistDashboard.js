import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, CircularProgress, Alert, Chip } from '@mui/material';
import MaterialCard from '../components/MaterialCard';
import { materialAPI } from '../services/api';

const ArtistDashboard = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecommendedMaterials();
  }, []);

  const fetchRecommendedMaterials = async () => {
    setLoading(true);
    try {
      const response = await materialAPI.getRecommendedMaterials();
      setMaterials(response.data || []);
      setError('');
    } catch (err) {
      setError(err.error || 'Failed to load recommended materials');
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

  const handleContact = (material) => {
    alert(`Contact: ${material.contactEmail}\n\nBusiness: ${material.businessName}`);
    // Future: Open a chat modal or email client
  };

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <Container>
        <Box sx={{ marginBottom: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', marginBottom: 1, color: '#2c3e50' }}>
            Artist Dashboard
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Curated materials perfect for your creative projects
          </Typography>
        </Box>

        <Box sx={{ marginBottom: 3 }}>
          <Typography variant="body2" sx={{ marginBottom: 1 }}>
            <strong>Recommended Materials:</strong>
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip label="Bronze" color="primary" variant="outlined" />
            <Chip label="Copper" color="primary" variant="outlined" />
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ marginBottom: 3 }}>{error}</Alert>}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
            <CircularProgress />
          </Box>
        ) : materials.length === 0 ? (
          <Alert severity="info">
            No recommended materials available yet. Check back soon!
          </Alert>
        ) : (
          <Box>
            <Typography variant="h6" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
              Available for You ({materials.length})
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

export default ArtistDashboard;
