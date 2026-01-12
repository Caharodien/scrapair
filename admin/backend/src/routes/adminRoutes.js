const express = require('express');
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/login', adminController.login);

// Protected routes (requires authentication)
router.get('/materials', authenticate, adminController.getAllMaterials);
router.get('/materials/:id', authenticate, adminController.getMaterialById);
router.post('/materials', authenticate, adminController.createMaterial);
router.put('/materials/:id', authenticate, adminController.updateMaterial);
router.delete('/materials/:id', authenticate, adminController.deleteMaterial);

// Statistics
router.get('/statistics', authenticate, adminController.getStatistics);

module.exports = router;
