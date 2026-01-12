import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip
} from '@mui/material';
import { format } from 'date-fns';

const MaterialCard = ({ material, onContact }) => {
  return (
    <Card sx={{ marginBottom: 2, boxShadow: 3, borderLeft: '4px solid #27ae60' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 1 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            {material.businessName}
          </Typography>
          <Chip
            label={material.materialType}
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 'bold' }}
          />
        </Box>

        <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 1 }}>
          <strong>Quantity:</strong> {material.quantity}
        </Typography>

        {material.description && (
          <Typography variant="body2" sx={{ marginBottom: 1, fontStyle: 'italic' }}>
            <strong>Description:</strong> {material.description}
          </Typography>
        )}

        <Typography variant="caption" color="textSecondary">
          Posted: {format(new Date(material.createdAt), 'MMM d, yyyy HH:mm')}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          variant="contained"
          sx={{ backgroundColor: '#27ae60', '&:hover': { backgroundColor: '#229954' } }}
          onClick={() => onContact(material)}
        >
          Contact Owner
        </Button>
        <Typography variant="caption" sx={{ marginLeft: 'auto' }}>
          📧 {material.contactEmail}
        </Typography>
      </CardActions>
    </Card>
  );
};

export default MaterialCard;
