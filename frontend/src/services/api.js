import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Material endpoints
export const materialAPI = {
  /**
   * Post a new material (Business Owner)
   * @param {Object} materialData - { businessName, materialType, quantity, description, contactEmail }
   */
  postMaterial: async (materialData) => {
    try {
      const response = await apiClient.post('/materials', materialData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to post material' };
    }
  },

  /**
   * Get all materials (Recycler)
   */
  getAllMaterials: async () => {
    try {
      const response = await apiClient.get('/materials');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch materials' };
    }
  },

  /**
   * Get recommended materials for Artists (Bronze, Copper)
   */
  getRecommendedMaterials: async () => {
    try {
      const response = await apiClient.get('/materials/recommended');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch recommended materials' };
    }
  }
};

export default apiClient;
