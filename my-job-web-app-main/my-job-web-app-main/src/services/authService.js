import httpRequest from '../utils/httpRequest';
import { AUTH_CONFIG } from '../configs/constants';

const DEMO_USERS = [
  {
    email: 'demo@jobseeker.com',
    password: 'Demo123!', // Đủ mạnh: chữ hoa, thường, số, ký tự đặc biệt
    role_name: 'job_seeker',
    user: {
      id: 1,
      name: 'Demo Job Seeker',
      email: 'demo@jobseeker.com',
      role: 'job_seeker',
      avatarUrl: null,
    },
  },
  {
    email: 'demo@employer.com',
    password: 'Demo123!', // Đủ mạnh: chữ hoa, thường, số, ký tự đặc biệt
    role_name: 'employer',
    user: {
      id: 2,
      name: 'Demo Employer',
      email: 'demo@employer.com',
      role: 'employer',
      avatarUrl: null,
    },
  },
];

const authService = {
  getToken: (email, password, role_name) => {
    const found = DEMO_USERS.find(
      (u) => u.email === email && u.password === password && u.role_name === role_name
    );
    if (found) {
      localStorage.setItem('demo_user', JSON.stringify(found.user));
      return Promise.resolve({
        access_token: 'demo-access-token',
        refresh_token: 'demo-refresh-token',
        user: found.user,
      });
    } else {
      return Promise.reject({
        error: 'Sai tài khoản hoặc mật khẩu demo',
      });
    }
  },
  convertToken: (clientId, clientSecrect, provider, token) => {
    const url = 'api/auth/convert-token/';

    const data = {
      grant_type: AUTH_CONFIG.CONVERT_TOKEN_KEY,
      client_id: clientId,
      client_secret: clientSecrect,
      backend: provider,
      token: token,
    };

    return httpRequest.post(url, data);
  },
  revokToken: (accessToken, backend) => {
    const url = 'api/auth/revoke-token/';

    const data = {
      client_id: AUTH_CONFIG.CLIENT_ID,
      client_secret: AUTH_CONFIG.CLIENT_SECRECT,
      token: accessToken,
      backend: backend
    };

    return httpRequest.post(url, data);
  },
  checkCreds: (email, roleName) => {
    const url = 'api/auth/check-creds/';

    const data = {
      email: email,
      roleName: roleName,
    };

    return httpRequest.post(url, data);
  },
  jobSeekerRegister: () => Promise.reject({ error: 'Chức năng demo, không hỗ trợ đăng ký.' }),
  employerRegister: () => Promise.reject({ error: 'Chức năng demo, không hỗ trợ đăng ký.' }),
  getUserInfo: () => {
    const user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) return Promise.resolve(user);
    return Promise.reject({ error: 'Chưa đăng nhập demo' });
  },
  updateUser: (data) => {
    let user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) {
      user = { ...user, ...data };
      localStorage.setItem('demo_user', JSON.stringify(user));
      return Promise.resolve(user);
    }
    return Promise.reject({ error: 'Chưa đăng nhập demo' });
  },
  updateAvatar: (data) => {
    let user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) {
      user.avatarUrl = data?.avatarUrl || null;
      localStorage.setItem('demo_user', JSON.stringify(user));
      return Promise.resolve({ avatarUrl: user.avatarUrl });
    }
    return Promise.reject({ error: 'Chưa đăng nhập demo' });
  },
  deleteAvatar: () => {
    let user = JSON.parse(localStorage.getItem('demo_user'));
    if (user) {
      user.avatarUrl = null;
      localStorage.setItem('demo_user', JSON.stringify(user));
      return Promise.resolve({ avatarUrl: null });
    }
    return Promise.reject({ error: 'Chưa đăng nhập demo' });
  },
  changePassword: () => Promise.resolve(),
  forgotPassword: () => Promise.reject({ error: 'Chức năng demo, không hỗ trợ.' }),
  resetPassword: () => Promise.reject({ error: 'Chức năng demo, không hỗ trợ.' }),
  getUserSettings: () => Promise.resolve({}),
  updateUserSettings: () => Promise.resolve({}),
};

export default authService;
