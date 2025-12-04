import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://your-production-url.com/api'
  : 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 600000, // 10 minutes for AI generation
});

// Request interceptor for loading states
api.interceptors.request.use((config) => {
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Authentication
  register: async (userData) => {
    const response = await api.post('/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/login', credentials);
    return response.data;
  },

  // Gallery
  getGallery: async (username) => {
    const response = await api.get(`/gallery/${username}`);
    return response.data;
  },

  saveGallery: async (username, items) => {
    const response = await api.post(`/gallery/${username}`, items);
    return response.data;
  },

  // Get available styles
  getStyles: async () => {
    const response = await api.get('/styles');
    return response.data;
  },

  // Generate image with AI
  generateImage: async (formData) => {
    const response = await api.post('/generate-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Generate music with AI
  generateMusic: async (formData) => {
    const response = await api.post('/generate-music', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Encrypt audio with steganography (backend)
  encryptAudio: async (formData) => {
    const response = await api.post('/encrypt-audio', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Decrypt audio steganography (backend)
  decryptAudio: async (formData) => {
    const response = await api.post('/decrypt-audio', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Encrypt image with steganography (backend)
  encryptImage: async (formData) => {
    const response = await api.post('/encrypt-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Decrypt image steganography (backend)
  decryptImage: async (formData) => {
    const response = await api.post('/decrypt-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Download file
  downloadFile: async (filename) => {
    try {
      console.log('Downloading file:', filename);
      const response = await api.get(`/download/${filename}`, {
        responseType: 'blob',
      });
      console.log('Download response:', response);
      return response.data;
    } catch (error) {
      console.error('Download error:', error);
      throw error;
    }
  },
};

export default api;