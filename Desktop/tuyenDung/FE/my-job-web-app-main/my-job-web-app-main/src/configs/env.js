// Environment Configuration
const env = {
  // Backend API URL (Node.js API)
  REACT_APP_BASE_URL: process.env.REACT_APP_BASE_URL || 'http://localhost:5000',
  
  // Authentication
  REACT_APP_JWT_SECRET: process.env.REACT_APP_JWT_SECRET || 'your_secret_key_here',
  REACT_APP_JWT_EXPIRE: process.env.REACT_APP_JWT_EXPIRE || '7d',
  
  // Social Login (Optional)
  REACT_APP_FACEBOOK_CLIENT_ID: process.env.REACT_APP_FACEBOOK_CLIENT_ID || '',
  REACT_APP_FACEBOOK_CLIENT_SECRET: process.env.REACT_APP_FACEBOOK_CLIENT_SECRET || '',
  REACT_APP_GOOGLE_CLIENT_ID: process.env.REACT_APP_GOOGLE_CLIENT_ID || '',
  REACT_APP_GOOGLE_CLIENT_SECRET: process.env.REACT_APP_GOOGLE_CLIENT_SECRET || '',
  
  // Maps API (Optional)
  REACT_APP_GOONGAPI_KEY: process.env.REACT_APP_GOONGAPI_KEY || '',
  REACT_APP_GOONGAPI_ACCESS_TOKEN: process.env.REACT_APP_GOONGAPI_ACCESS_TOKEN || '',
  REACT_APP_BING_MAPS_KEY: process.env.REACT_APP_BING_MAPS_KEY || '',
  
  // Chatbot (Optional)
  JOB_SEEKER_BOT_AGENT_ID: process.env.JOB_SEEKER_BOT_AGENT_ID || '',
  EMPLOYER_BOT_AGENT_ID: process.env.EMPLOYER_BOT_AGENT_ID || '',
  
  // Firebase (Optional)
  REACT_APP_FIREBASE_API_KEY: process.env.REACT_APP_FIREBASE_API_KEY || '',
  REACT_APP_FIREBASE_AUTH_DOMAIN: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || '',
  REACT_APP_FIREBASE_PROJECT_ID: process.env.REACT_APP_FIREBASE_PROJECT_ID || '',
  REACT_APP_FIREBASE_STORAGE_BUCKET: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || '',
  REACT_APP_FIREBASE_MESSAGING_SENDER_ID: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '',
  REACT_APP_FIREBASE_APP_ID: process.env.REACT_APP_FIREBASE_APP_ID || '',
  
  // Development
  NODE_ENV: process.env.NODE_ENV || 'development',
  REACT_APP_DEBUG: process.env.REACT_APP_DEBUG === 'true',
};

export default env; 