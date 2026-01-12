import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  CircularProgress
} from '@mui/material';

const MaterialForm = ({ onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    materialType: 'Metals',
    quantity: '',
    description: '',
    contactEmail: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const materialTypes = ['Metals', 'Aluminum', 'Bronze', 'Copper', 'Steel', 'Other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.businessName.trim()) {
      setError('Business name is required');
      return;
    }
    if (!formData.quantity.trim()) {
      setError('Quantity is required');
      return;
    }
    if (!formData.contactEmail.trim()) {
      setError('Contact email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      setError('Please enter a valid email');
      return;
    }

    try {
      await onSubmit(formData);
      setSuccess('Material posted successfully!');
      setFormData({
        businessName: '',
        materialType: 'Metals',
        quantity: '',
        description: '',
        contactEmail: ''
      });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.error || 'Failed to post material');
    }
  };

  return (
    <Card sx={{ maxWidth: 500, margin: '0 auto', boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
          Post Your Materials
        </Typography>

        {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ marginBottom: 2 }}>{success}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Business Name"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            required
          />

          <TextField
            label="Material Type"
            name="materialType"
            value={formData.materialType}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            select
            SelectProps={{ native: true }}
          >
            {materialTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </TextField>

          <TextField
            label="Quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            placeholder="e.g., 100 kg"
            required
          />

          <TextField
            label="Description (Optional)"
            name="description"
            value={formData.description}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            placeholder="Additional details about your materials..."
          />

          <TextField
            label="Contact Email"
            name="contactEmail"
            type="email"
            value={formData.contactEmail}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            required
          />

          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: '#27ae60',
              '&:hover': { backgroundColor: '#229954' },
              padding: '10px',
              fontWeight: 'bold'
            }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Post Material'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MaterialForm;
