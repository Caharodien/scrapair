const { verifyCredentials, generateToken } = require('../config/jwt');
const adminService = require('../services/adminService');

/**
 * Admin Login
 */
const login = (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        error: 'Username and password are required'
      });
    }

    if (!verifyCredentials(username, password)) {
      return res.status(401).json({
        error: 'Invalid username or password'
      });
    }

    const token = generateToken({
      username: username,
      role: 'admin',
      loginTime: new Date().toISOString()
    });

    res.status(200).json({
      message: 'Login successful',
      token: token,
      admin: {
        username: username,
        role: 'admin'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all materials (Admin view)
 */
const getAllMaterials = (req, res) => {
  try {
    const materials = adminService.getAllMaterials();
    res.status(200).json({
      message: 'All materials retrieved',
      count: materials.length,
      data: materials
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get material by ID
 */
const getMaterialById = (req, res) => {
  try {
    const { id } = req.params;
    const material = adminService.getMaterialById(parseInt(id));

    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }

    res.status(200).json({
      message: 'Material retrieved',
      data: material
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new material (Admin)
 */
const createMaterial = (req, res) => {
  try {
    const { businessName, materialType, quantity, description, contactEmail } = req.body;

    if (!businessName || !materialType || !quantity || !contactEmail) {
      return res.status(400).json({
        error: 'Missing required fields'
      });
    }

    const material = adminService.createMaterial({
      businessName,
      materialType,
      quantity,
      description,
      contactEmail
    });

    res.status(201).json({
      message: 'Material created successfully',
      data: material
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update material by ID
 */
const updateMaterial = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const material = adminService.updateMaterial(parseInt(id), updates);

    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }

    res.status(200).json({
      message: 'Material updated successfully',
      data: material
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete material by ID
 */
const deleteMaterial = (req, res) => {
  try {
    const { id } = req.params;
    const material = adminService.deleteMaterial(parseInt(id));

    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }

    res.status(200).json({
      message: 'Material deleted successfully',
      data: material
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get statistics
 */
const getStatistics = (req, res) => {
  try {
    const stats = adminService.getStatistics();
    res.status(200).json({
      message: 'Statistics retrieved',
      data: stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  login,
  getAllMaterials,
  getMaterialById,
  createMaterial,
  updateMaterial,
  deleteMaterial,
  getStatistics
};
