import httpRequest from '../utils/httpRequest';
import { API_ENDPOINTS } from '../configs/config';

const authService = {
  // Simple login function
  login: (username, password) => {
    const data = { username, password };
    return httpRequest.post('/api/login', data);
  },

  // Simple register function
  register: (userData) => {
    return httpRequest.post('/api/register', userData);
  },

  // Get user info
  getUserInfo: () => {
    return httpRequest.get('/api/users');
  },

  // Logout
  logout: () => {
    return httpRequest.post('/api/logout');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Set token to localStorage
  setToken: (token) => {
    localStorage.setItem('token', token);
  },

  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('token');
  }
};

export default authService;
