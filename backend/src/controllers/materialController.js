const materialService = require('../services/materialService');

// POST - Create new material post
const createMaterial = (req, res) => {
  try {
    const { businessName, materialType, quantity, description, contactEmail } = req.body;

    // Validation
    if (!businessName || !materialType || !quantity || !contactEmail) {
      return res.status(400).json({
        error: 'Missing required fields: businessName, materialType, quantity, contactEmail'
      });
    }

    const material = materialService.addMaterial({
      businessName,
      materialType,
      quantity,
      description,
      contactEmail
    });

    res.status(201).json({
      message: 'Material posted successfully',
      data: material
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET - Get all materials (for Recyclers)
const getAllMaterials = (req, res) => {
  try {
    const materials = materialService.getAllMaterials();
    res.status(200).json({
      message: 'All materials retrieved',
      count: materials.length,
      data: materials
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET - Get recommended materials for Artists
const getRecommendedMaterials = (req, res) => {
  try {
    const recommendedMaterials = materialService.getRecommendedMaterials();
    res.status(200).json({
      message: 'Artist recommended materials',
      count: recommendedMaterials.length,
      data: recommendedMaterials
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createMaterial,
  getAllMaterials,
  getRecommendedMaterials
};
