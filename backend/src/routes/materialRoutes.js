const express = require('express');
const materialController = require('../controllers/materialController');

const router = express.Router();

// POST - Business owners post excess materials
router.post('/', materialController.createMaterial);

// GET - Recyclers view all materials
router.get('/', materialController.getAllMaterials);

// GET - Artists view recommended materials
router.get('/recommended', materialController.getRecommendedMaterials);

module.exports = router;
