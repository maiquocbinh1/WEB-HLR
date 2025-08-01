import env from './env';

// Backend API Configuration
export const API_CONFIG = {
  BASE_URL: env.REACT_APP_BASE_URL,
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Authentication Configuration
export const AUTH_CONFIG = {
  JWT_SECRET: env.REACT_APP_JWT_SECRET,
  JWT_EXPIRE: env.REACT_APP_JWT_EXPIRE,
  ACCESS_TOKEN_KEY: 'access_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
};

// Social Login Configuration (Optional)
export const SOCIAL_CONFIG = {
  FACEBOOK: {
    CLIENT_ID: env.REACT_APP_FACEBOOK_CLIENT_ID,
    CLIENT_SECRET: env.REACT_APP_FACEBOOK_CLIENT_SECRET,
  },
  GOOGLE: {
    CLIENT_ID: env.REACT_APP_GOOGLE_CLIENT_ID,
    CLIENT_SECRET: env.REACT_APP_GOOGLE_CLIENT_SECRET,
  },
};

// Maps Configuration (Optional)
export const MAPS_CONFIG = {
  GOONG: {
    API_KEY: env.REACT_APP_GOONGAPI_KEY,
    ACCESS_TOKEN: env.REACT_APP_GOONGAPI_ACCESS_TOKEN,
  },
  BING: {
    MAPS_KEY: env.REACT_APP_BING_MAPS_KEY,
  },
};

// Chatbot Configuration (Optional)
export const CHATBOT_CONFIG = {
  JOB_SEEKER_BOT: {
    AGENT_ID: env.JOB_SEEKER_BOT_AGENT_ID,
    CHAT_TITLE: 'MyJob AI',
    CHAT_ICON: 'https://res.cloudinary.com/dtnpj540t/image/upload/v1705727937/my-job/system-images/job-seeker-chatbot-icon.png',
  },
  EMPLOYER_BOT: {
    AGENT_ID: env.EMPLOYER_BOT_AGENT_ID,
    CHAT_TITLE: 'MyJob AI',
    CHAT_ICON: 'https://res.cloudinary.com/dtnpj540t/image/upload/v1705747491/my-job/system-images/employer-chatbot-icon.png',
  },
};

// Firebase Configuration (Optional)
export const FIREBASE_CONFIG = {
  API_KEY: env.REACT_APP_FIREBASE_API_KEY,
  AUTH_DOMAIN: env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  PROJECT_ID: env.REACT_APP_FIREBASE_PROJECT_ID,
  STORAGE_BUCKET: env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  MESSAGING_SENDER_ID: env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  APP_ID: env.REACT_APP_FIREBASE_APP_ID,
};

// Application Configuration
export const APP_CONFIG = {
  NAME: 'MyJob',
  VERSION: '1.0.0',
  PLATFORM: 'WEB',
  DEFAULT_LANGUAGE: 'vi',
  DEFAULT_CURRENCY: 'VND',
  DEFAULT_TIMEZONE: 'Asia/Ho_Chi_Minh',
  DEBUG: env.REACT_APP_DEBUG,
  NODE_ENV: env.NODE_ENV,
};

// API Endpoints (Node.js API)
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    TOKEN: '/api/auth/token',
    CONVERT_TOKEN: '/api/auth/convert-token',
    REVOKE_TOKEN: '/api/auth/revoke-token',
    EMAIL_EXISTS: '/api/auth/email-exists',
    CHECK_CREDS: '/api/auth/check-creds',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    CHANGE_PASSWORD: '/api/auth/change-password',
    UPDATE_USER: '/api/auth/update-user',
    AVATAR: '/api/auth/avatar',
    USER_INFO: '/api/auth/user-info',
    JOB_SEEKER_REGISTER: '/api/auth/job-seeker/register',
    EMPLOYER_REGISTER: '/api/auth/employer/register',
  },
  
  // Jobs
  JOBS: {
    // Web endpoints
    WEB_BASE: '/api/jobs',
    WEB_JOB_POSTS: '/api/jobs',
    WEB_PRIVATE_JOB_POSTS: '/api/job/web/private-job-posts/',
    WEB_JOB_SUGGEST: '/api/job/web/seach/job-suggest-title/',
    WEB_JOB_SEEKER_ACTIVITY: '/api/job/web/job-seeker-job-posts-activity/',
    WEB_EMPLOYER_ACTIVITY: '/api/job/web/employer-job-posts-activity/',
    WEB_NOTIFICATIONS: '/api/job/web/job-post-notifications/',
    
    // App endpoints
    APP_BASE: '/api/job/app/',
    APP_JOB_POSTS: '/api/job/app/job-posts/',
    APP_JOB_SEEKER_ACTIVITY: '/api/job/app/job-seeker-job-posts-activity/',
    APP_NOTIFICATIONS: '/api/job/app/job-post-notifications/',
    
    // Statistics
    STATISTICS: {
      EMPLOYER_GENERAL: '/api/job/web/statistics/employer-general-statistics/',
      EMPLOYER_RECRUITMENT: '/api/job/web/statistics/employer-recruitment-statistics/',
      EMPLOYER_CANDIDATE: '/api/job/web/statistics/employer-candidate-statistics/',
      EMPLOYER_APPLICATION: '/api/job/web/statistics/employer-application-statistics/',
      EMPLOYER_RECRUITMENT_RANK: '/api/job/web/statistics/employer-recruitment-statistics-by-rank/',
      JOB_SEEKER_GENERAL: '/api/job/web/statistics/job-seeker-general-statistics/',
      JOB_SEEKER_TOTAL_VIEW: '/api/job/web/statistics/job-seeker-total-view/',
      JOB_SEEKER_ACTIVITY: '/api/job/web/statistics/job-seeker-activity-statistics/',
    },
  },
  
  // Companies
  COMPANIES: {
    // Web endpoints
    WEB_BASE: '/api/companies',
    WEB_COMPANIES: '/api/companies',
    WEB_PRIVATE_COMPANIES: '/api/info/web/private-companies/',
    WEB_COMPANY_INFO: '/api/info/web/company/',
    WEB_COMPANY_JOB_POSTS: '/api/info/web/company/job-posts/',
    WEB_COMPANY_IMAGES: '/api/info/web/company-images/',
    WEB_COMPANY_FOLLOW: '/api/info/web/companies-follow/',
    
    // App endpoints
    APP_BASE: '/api/info/app/',
    APP_COMPANIES: '/api/info/app/companies/',
  },
  
  // Resumes
  RESUMES: {
    // Web endpoints
    WEB_BASE: '/api/resumes',
    WEB_RESUMES: '/api/resumes',
    WEB_PRIVATE_RESUMES: '/api/info/web/private-resumes/',
    WEB_RESUME_SAVED: '/api/info/web/resumes-saved/',
    WEB_RESUME_VIEWS: '/api/info/web/resume-views/',
    
    // App endpoints
    APP_BASE: '/api/info/app/',
    APP_PRIVATE_RESUMES: '/api/info/app/private-resumes/',
    APP_RESUME_VIEWS: '/api/info/app/resume-views/',
  },
  
  // Job Seeker Profiles
  PROFILES: {
    // Web endpoints
    WEB_BASE: '/api/info/web/',
    WEB_PROFILE: '/api/info/profile/',
    WEB_JOB_SEEKER_PROFILES: '/api/info/web/job-seeker-profiles/',
    
    // App endpoints
    APP_BASE: '/api/info/app/',
    APP_JOB_SEEKER_PROFILES: '/api/info/app/job-seeker-profiles/',
  },
  
  // Experience & Education Details
  DETAILS: {
    // Web endpoints
    WEB_EXPERIENCES: '/api/info/web/experiences-detail/',
    WEB_EDUCATIONS: '/api/info/web/educations-detail/',
    WEB_CERTIFICATES: '/api/info/web/certificates-detail/',
    WEB_LANGUAGE_SKILLS: '/api/info/web/language-skills/',
    WEB_ADVANCED_SKILLS: '/api/info/web/advanced-skills/',
    
    // App endpoints
    APP_EXPERIENCES: '/api/info/app/experiences-detail/',
    APP_EDUCATIONS: '/api/info/app/educations-detail/',
    APP_CERTIFICATES: '/api/info/app/certificates-detail/',
    APP_LANGUAGE_SKILLS: '/api/info/app/language-skills/',
    APP_ADVANCED_SKILLS: '/api/info/app/advanced-skills/',
  },
  
  // Common
  COMMON: {
    BASE: '/api',
    CITIES: '/api/cities',
    DISTRICTS: '/api/districts',
    CAREERS: '/api/careers',
    JOB_TYPES: '/api/job-types',
    EXPERIENCE_LEVELS: '/api/experience-levels',
    EDUCATION_LEVELS: '/api/education-levels',
    COMPANY_SIZES: '/api/company-sizes',
    TOP_CAREERS: '/api/top-careers',
    CONFIGS: '/api/configs',
  },
  
  // MyJob (Feedbacks, Banners, etc.)
  MYJOB: {
    BASE: '/api/myjob/',
    WEB_FEEDBACKS: '/api/myjob/web/feedbacks/',
    WEB_BANNERS: '/api/myjob/web/banner/',
    WEB_SMS_DOWNLOAD: '/api/myjob/web/sms-download-app/',
  },
  
  // Chatbot
  CHATBOT: {
    BASE: '/api/chatbot/',
  },
};

export default {
  API_CONFIG,
  AUTH_CONFIG,
  SOCIAL_CONFIG,
  MAPS_CONFIG,
  CHATBOT_CONFIG,
  FIREBASE_CONFIG,
  APP_CONFIG,
  API_ENDPOINTS,
}; 