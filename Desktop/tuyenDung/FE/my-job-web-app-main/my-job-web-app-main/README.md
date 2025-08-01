<p align="center">
 
 <img src="https://github.com/BuiKhanhHuy/my-job-web-app/assets/69914972/3252a6c3-4ec7-46cd-8265-e1d42ade58ea" width="200"  alt="Image" />
 
</p>
<h1 align="center">JOB PORTAL SYSTEM</h1>
<h1 align="center">MyJob Web Application (ReactJS)</h1>


### 👉 Update the data in `.env` file

Create `.env` file

```plaintext
my-job-web-app/
  |-- ...
  |-- src
  |-- .env 👈
```

```plaintext
REACT_APP_NODE_ENV=local

REACT_APP_BASE_URL=http://localhost:8000 (server URL)

REACT_APP_MYJOB_SERVER_CLIENT_ID=
REACT_APP_MYJOB_SERVER_CLIENT_SECRECT=

REACT_APP_FACEBOOK_CLIENT_ID=
REACT_APP_FACEBOOK_CLIENT_SECRET=

REACT_APP_GOOGLE_CLIENT_ID=
REACT_APP_GOOGLE_CLIENT_SECRET=

REACT_APP_GOONGAPI_KEY=
REACT_APP_GOONGAPI_ACCESS_TOKEN=

REACT_APP_BING_MAPS_KEY=

REACT_APP_CHAT_APP_ID=
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
REACT_APP_FIREBASE_MEASUREMENT_ID=
```

### 👉 Run app

<table><tbody><tr><td><h4>Docker</h4></td><td><h4>Manual (Windows)</h4></td></tr><tr><td><pre><code class="language-plaintext">docker compose -p myjob-web-app up -d</code></pre><p>→ Go to: <a href="http://localhost:80">http://localhost:8000</a></p></td><td><pre><code class="language-plaintext">npm install</code></pre><pre><code class="language-plaintext">npm start</code></pre><p>→ Go to: <a href="http://localhost:3000">http://localhost:3000</a></p></td></tr></tbody></table>


#### 👉 Test account

*   Job seeker:
    *   Email: test@gmail.com
    *   Password: 123
*   Employer
    *   Email: employer\[1-4900\]@gmail.com
    *   Password: 123

## Backend & Mobile repo link

```
# MyJob Frontend - React App

Frontend React application for the MyJob recruitment platform, now integrated with Django API backend.

## Features

- **Modern React Architecture**: Built with React 18, Redux Toolkit, and Material-UI
- **Django API Integration**: Seamlessly connects to Django REST API backend
- **OAuth2 Authentication**: Supports token-based authentication with social login
- **Responsive Design**: Mobile-first responsive design with Material-UI components
- **Real-time Features**: Chat functionality and notifications
- **File Upload**: Support for resume and company image uploads
- **Search & Filter**: Advanced job and resume search capabilities

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Django API backend running on `http://localhost:8000`

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-job-web-app-main/my-job-web-app-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Backend API URL (Django API)
   REACT_APP_BASE_URL=http://localhost:8000
   
   # Authentication
   REACT_APP_JWT_SECRET=your_secret_key_here
   REACT_APP_JWT_EXPIRE=7d
   
   # Social Login (Optional)
   REACT_APP_FACEBOOK_CLIENT_ID=
   REACT_APP_FACEBOOK_CLIENT_SECRET=
   REACT_APP_GOOGLE_CLIENT_ID=
   REACT_APP_GOOGLE_CLIENT_SECRET=
   
   # Maps API (Optional)
   REACT_APP_GOONGAPI_KEY=
   REACT_APP_GOONGAPI_ACCESS_TOKEN=
   REACT_APP_BING_MAPS_KEY=
   
   # Chatbot (Optional)
   JOB_SEEKER_BOT_AGENT_ID=
   EMPLOYER_BOT_AGENT_ID=
   
   # Firebase (Optional)
   REACT_APP_FIREBASE_API_KEY=
   REACT_APP_FIREBASE_AUTH_DOMAIN=
   REACT_APP_FIREBASE_PROJECT_ID=
   REACT_APP_FIREBASE_STORAGE_BUCKET=
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
   REACT_APP_FIREBASE_APP_ID=
   
   # Development
   NODE_ENV=development
   REACT_APP_DEBUG=true
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## API Integration

### Authentication Endpoints
- **Login**: `POST /api/auth/token/`
- **Register Job Seeker**: `POST /api/auth/job-seeker/register/`
- **Register Employer**: `POST /api/auth/employer/register/`
- **Logout**: `POST /api/auth/revoke-token/`
- **User Info**: `GET /api/auth/user-info/`

### Job Endpoints
- **Get Jobs**: `GET /api/job/web/job-posts/`
- **Create Job**: `POST /api/job/web/private-job-posts/`
- **Update Job**: `PUT /api/job/web/private-job-posts/{id}/`
- **Delete Job**: `DELETE /api/job/web/private-job-posts/{id}/`
- **Search Jobs**: `GET /api/job/web/seach/job-suggest-title/`

### Company Endpoints
- **Get Companies**: `GET /api/info/web/companies/`
- **Create Company**: `POST /api/info/web/private-companies/`
- **Update Company**: `PUT /api/info/web/private-companies/{id}/`
- **Follow Company**: `POST /api/info/web/companies-follow/`

### Resume Endpoints
- **Get Resumes**: `GET /api/info/web/resumes/`
- **Create Resume**: `POST /api/info/web/private-resumes/`
- **Update Resume**: `PUT /api/info/web/private-resumes/{id}/`
- **Save Resume**: `POST /api/info/web/resumes-saved/`

### Common Endpoints
- **Cities**: `GET /api/common/cities/`
- **Districts**: `GET /api/common/districts/`
- **Careers**: `GET /api/common/careers/`
- **Job Types**: `GET /api/common/job-types/`

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
│   ├── authPages/      # Authentication pages
│   ├── defaultPages/   # Public pages
│   ├── employerPages/  # Employer-specific pages
│   └── jobSeekerPages/ # Job seeker-specific pages
├── services/           # API service functions
│   ├── authService.js  # Authentication API calls
│   ├── jobService.js   # Job-related API calls
│   ├── companyService.js # Company-related API calls
│   ├── resumeService.js # Resume-related API calls
│   └── commonService.js # Common API calls
├── configs/            # Configuration files
│   ├── env.js          # Environment variables
│   └── config.js       # API endpoints and app config
├── utils/              # Utility functions
│   └── httpRequest.js  # Axios instance with interceptors
├── redux/              # Redux store and slices
└── assets/             # Static assets (images, fonts, etc.)
```

## Key Services

### Authentication Service
- OAuth2 token management
- Social login integration
- User registration (Job Seeker/Employer)
- Password management

### Job Service
- Job posting CRUD operations
- Job search and filtering
- Job application management
- Statistics and analytics

### Company Service
- Company profile management
- Company following system
- Company image uploads
- Company statistics

### Resume Service
- Resume CRUD operations
- Resume saving/viewing
- CV file uploads
- Resume analytics

### Common Service
- Location data (cities, districts)
- Career and job type data
- File uploads
- System configurations

## State Management

The app uses Redux Toolkit for state management with the following slices:
- **authSlice**: User authentication state
- **configSlice**: App configuration
- **chatSlice**: Chat functionality
- **jobSlice**: Job-related state
- **companySlice**: Company-related state
- **resumeSlice**: Resume-related state

## Routing

The app uses React Router with role-based routing:
- **Public Routes**: Home, Login, Register, Job Listings
- **Job Seeker Routes**: Profile, Resume Management, Job Applications
- **Employer Routes**: Company Management, Job Posting, Candidate Management

## Styling

- **Material-UI**: Primary UI component library
- **Sass**: CSS preprocessing
- **Responsive Design**: Mobile-first approach
- **Custom Components**: Branded components for MyJob

## Development

### Available Scripts

- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App

### Code Style

- ESLint configuration for code quality
- Prettier for code formatting
- Consistent naming conventions
- Component-based architecture

## Deployment

### Production Build
```bash
npm run build
```

### Environment Variables for Production
Update the `.env` file with production values:
- Set `REACT_APP_BASE_URL` to your production API URL
- Configure production API keys
- Set `NODE_ENV=production`

## Troubleshooting

### Common Issues

1. **API Connection Errors**
   - Ensure Django backend is running on port 8000
   - Check CORS configuration in Django
   - Verify API endpoints in `configs/config.js`

2. **Authentication Issues**
   - Clear browser cookies and localStorage
   - Check token expiration settings
   - Verify OAuth2 configuration

3. **File Upload Issues**
   - Check file size limits
   - Verify upload endpoint configuration
   - Ensure proper Content-Type headers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Check the Django API documentation
- Review the API endpoints in `configs/config.js`
- Check browser console for error messages
- Verify network requests in browser DevTools
