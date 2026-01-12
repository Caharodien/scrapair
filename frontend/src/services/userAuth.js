import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('userToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// User Authentication
export const userAuthAPI = {
  /**
   * Business Signup
   */
  businessSignup: async (businessData) => {
    try {
      const response = await apiClient.post('/auth/business/signup', businessData);
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Signup failed' };
    }
  },

  /**
   * Business Login
   */
  businessLogin: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/business/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Login failed' };
    }
  },

  /**
   * Recycler Signup
   */
  recyclerSignup: async (recyclerData) => {
    try {
      const response = await apiClient.post('/auth/recycler/signup', recyclerData);
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Signup failed' };
    }
  },

  /**
   * Recycler Login
   */
  recyclerLogin: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/recycler/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Login failed' };
    }
  },

  /**
   * Logout
   */
  logout: () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
  }
};

// Material endpoints (for all users)
export const materialAPI = {
  postMaterial: async (materialData) => {
    try {
      const response = await apiClient.post('/materials', materialData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to post material' };
    }
  },

  getAllMaterials: async () => {
    try {
      const response = await apiClient.get('/materials');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch materials' };
    }
  },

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
