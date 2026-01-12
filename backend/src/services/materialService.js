// Mock database - In-memory storage for materials
let materialsDatabase = [];
let materialId = 1;

// Artist recommended material types
const RECOMMENDED_MATERIALS = ['Bronze', 'Copper'];

/**
 * Add a new material to the database
 * @param {Object} material - Material object with businessName, materialType, quantity, description, contactEmail
 * @returns {Object} - Created material with ID and timestamp
 */
const addMaterial = (material) => {
  const newMaterial = {
    id: materialId++,
    ...material,
    createdAt: new Date().toISOString()
  };
  materialsDatabase.push(newMaterial);
  return newMaterial;
};

/**
 * Get all materials in the database
 * @returns {Array} - All materials
 */
const getAllMaterials = () => {
  return materialsDatabase;
};

/**
 * Get recommended materials for artists based on specific material types
 * @returns {Array} - Materials that match artist-recommended types (Bronze, Copper)
 */
const getRecommendedMaterials = () => {
  return materialsDatabase.filter(material =>
    RECOMMENDED_MATERIALS.includes(material.materialType)
  );
};

/**
 * Get materials by type
 * @param {String} materialType - The type of material to filter by
 * @returns {Array} - Materials matching the type
 */
const getMaterialsByType = (materialType) => {
  return materialsDatabase.filter(material => material.materialType === materialType);
};

/**
 * Get a single material by ID
 * @param {Number} id - Material ID
 * @returns {Object|null} - Material object or null if not found
 */
const getMaterialById = (id) => {
  return materialsDatabase.find(material => material.id === id) || null;
};

/**
 * Delete a material by ID
 * @param {Number} id - Material ID
 * @returns {Boolean} - True if deleted, false if not found
 */
const deleteMaterial = (id) => {
  const index = materialsDatabase.findIndex(material => material.id === id);
  if (index > -1) {
    materialsDatabase.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = {
  addMaterial,
  getAllMaterials,
  getRecommendedMaterials,
  getMaterialsByType,
  getMaterialById,
  deleteMaterial
};
