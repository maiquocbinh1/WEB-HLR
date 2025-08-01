import Cookies from 'js-cookie';
import { AUTH_CONFIG } from '../configs/constants';

const tokenService = {
  getAccessTokenFromCookie: () => {
    return localStorage.getItem('demo_access_token') || 'demo-access-token';
  },
  getRefreshTokenFromCookie: () => {
    return localStorage.getItem('demo_refresh_token') || 'demo-refresh-token';
  },
  getProviderFromCookie: () => {
    return 'demo';
  },
  saveAccessTokenAndRefreshTokenToCookie: (accessToken, refreshToken, provider) => {
    localStorage.setItem('demo_access_token', accessToken);
    localStorage.setItem('demo_refresh_token', refreshToken);
    localStorage.setItem('demo_provider', provider || 'demo');
    return true;
  },
  removeAccessTokenAndRefreshTokenFromCookie: () => {
    localStorage.removeItem('demo_access_token');
    localStorage.removeItem('demo_refresh_token');
    localStorage.removeItem('demo_provider');
    localStorage.removeItem('demo_user');
    return true;
  },
};

export default tokenService;
