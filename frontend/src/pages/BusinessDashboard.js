import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Alert, Tabs, Tab, Card, CardContent, CircularProgress } from '@mui/material';
import MaterialForm from '../components/MaterialForm';
import MaterialCard from '../components/MaterialCard';
import { useUser } from '../context/UserContext';
import { materialAPI } from '../services/api';

const BusinessDashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useUser();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [myMaterials, setMyMaterials] = useState([]);
  const [allMaterials, setAllMaterials] = useState([]);
  const [loadingMaterials, setLoadingMaterials] = useState(false);
  const [error, setError] = useState('');

  // Redirect if not authenticated or not a business user
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.type !== 'business')) {
      navigate('/recycler/dashboard');
    }
  }, [isAuthenticated, user, authLoading, navigate]);

  // Fetch materials when tab changes
  useEffect(() => {
    if (tabValue === 1 && allMaterials.length === 0) {
      fetchAllMaterials();
    }
  }, [tabValue]);

  const handlePostMaterial = async (materialData) => {
    setLoading(true);
    setError('');
    try {
      const response = await materialAPI.postMaterial(materialData);
      // Refresh myMaterials list
      await fetchAllMaterials();
      alert('Material posted successfully!');
      return response;
    } catch (error) {
      setError('Failed to post material. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchAllMaterials = async () => {
    setLoadingMaterials(true);
    try {
      const response = await materialAPI.getAllMaterials();
      setAllMaterials(response.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load materials');
      setAllMaterials([]);
    } finally {
      setLoadingMaterials(false);
    }
  };

  if (authLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <Container>
        <Box sx={{ marginBottom: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', marginBottom: 1, color: '#2c3e50' }}>
            Welcome, {user?.businessName || user?.email}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Manage your materials and connect with recyclers and artists
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ marginBottom: 3 }}>{error}</Alert>}

        <Box sx={{ borderBottom: 1, borderColor: 'divider', marginBottom: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Post New Material" />
            <Tab label="Browse All Materials" />
          </Tabs>
        </Box>

        {/* Tab 1: Post Material Form */}
        {tabValue === 0 && (
          <Box sx={{ maxWidth: '600px' }}>
            <Card sx={{ marginBottom: 3 }}>
              <CardContent>
                <Alert severity="info" sx={{ marginBottom: 2 }}>
                  💡 Tip: Specify the material type, quantity, and contact information so recyclers and artists can reach you.
                </Alert>
                <MaterialForm onSubmit={handlePostMaterial} loading={loading} />
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Tab 2: Browse All Materials */}
        {tabValue === 1 && (
          <Box>
            {loadingMaterials ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
                <CircularProgress />
              </Box>
            ) : allMaterials.length === 0 ? (
              <Alert severity="info">
                No materials available yet. Post the first material!
              </Alert>
            ) : (
              <Box>
                <Typography variant="h6" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
                  All Materials ({allMaterials.length})
                </Typography>
                {allMaterials.map(material => (
                  <MaterialCard
                    key={material.id}
                    material={material}
                  />
                ))}
              </Box>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default BusinessDashboard;
