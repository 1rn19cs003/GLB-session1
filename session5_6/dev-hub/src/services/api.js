import axios from 'axios';

const api = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  defaults: {
    headers: {
      common: {},
    }
  },

  getAndCheckToken: () => {
    const token = api.defaults.headers.common['Authorization'];
    if (!token) {
      throw new Error('Unauthorized: No token provided');
    }
    return token;
  },

  get: async (url) => {
    try {
      const headers = {};
      if (url === '/auth/me') {
        const token = api.defaults.headers.common['Authorization'];
        if (!token) return { data: { error: 'Unauthorized' } };
        headers.Authorization = token;
      }
      
      const response = await axios.get(`${api.baseURL}${url}`, { headers });
      return { data: response.data };
    } catch (error) {
      console.error(`GET ${url} failed:`, error);
      throw error;
    }
  },

  post: async (url, data) => {
    try {
      const headers = {};
      
      // If it's a protected route (anything other than login/register/public projects)
      if (!url.startsWith('/auth/')) {
         const token = api.defaults.headers.common['Authorization'];
         if (token) headers.Authorization = token;
      }

      const response = await axios.post(`${api.baseURL}${url}`, data, { headers });
      return { data: response.data };
    } catch (error) {
      console.error(`POST ${url} failed:`, error);
      throw error;
    }
  },

  put: async (url, data) => {
    try {
      const headers = {};
      const token = api.defaults.headers.common['Authorization'];
      if (token) headers.Authorization = token;

      const response = await axios.put(`${api.baseURL}${url}`, data, { headers });
      return { data: response.data };
    } catch (error) {
      console.error(`PUT ${url} failed:`, error);
      throw error;
    }
  },

  delete: async (url) => {
    try {
      const headers = {};
      const token = api.defaults.headers.common['Authorization'];
      if (token) headers.Authorization = token;

      const response = await axios.delete(`${api.baseURL}${url}`, { headers });
      return { data: response.data };
    } catch (error) {
      console.error(`DELETE ${url} failed:`, error);
      throw error;
    }
  }
};

export default api;