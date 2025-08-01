import axios from 'axios';
import queryString from 'query-string';
import tokenService from '../services/tokenService';
import { API_CONFIG } from '../configs/config';

// URLs that don't require authentication
const notAuthenticationURL = [
  '/api/auth/token/',
  '/api/auth/convert-token/',
  '/api/auth/email-exists/',
  '/api/auth/check-creds/',
  '/api/auth/job-seeker/register/',
  '/api/auth/employer/register/',
  '/api/auth/forgot-password/',
  '/api/auth/reset-password/',
  '/api/common/',
  '/api/myjob/web/feedbacks/',
  '/api/myjob/web/banner/',
];

// Create axios instance with configuration
const httpRequest = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: {
    serialize: (params) => {
      return queryString.stringify(params, { arrayFormat: 'bracket' });
    },
  },
});

// Request interceptor
httpRequest.interceptors.request.use(
  (config) => {
    const accessToken = tokenService.getAccessTokenFromCookie();

    // Add authorization header if token exists and URL requires auth
    if (accessToken && !notAuthenticationURL.includes(config.url)) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
httpRequest.interceptors.response.use(
  (response) => {
    // Return only the data from response
    return response.data;
  },
  async (error) => {
    const originalConfig = error.config;

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      // Remove tokens from cookies
      tokenService.removeAccessTokenAndRefreshTokenFromCookie();
      
      // Redirect to login page if not already there
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
      
      return Promise.reject(error);
    }

    // Handle 403 Forbidden errors
    if (error.response?.status === 403) {
      console.error('Access forbidden:', error.response.data);
      return Promise.reject(error);
    }

    // Handle 404 Not Found errors
    if (error.response?.status === 404) {
      console.error('Resource not found:', error.response.data);
      return Promise.reject(error);
    }

    // Handle 500 Server errors
    if (error.response?.status >= 500) {
      console.error('Server error:', error.response.data);
      return Promise.reject(error);
    }

    // Handle network errors
    if (!error.response) {
      console.error('Network error:', error.message);
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default httpRequest;
