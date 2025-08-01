import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Layouts
import DefaultLayout from './layouts/DefaultLayout';
import HomeLayout from './layouts/HomeLayout';
import JobSeekerLayout from './layouts/JobSeekerLayout';
import EmployerLayout from './layouts/EmployerLayout';
import ChatLayout from './layouts/ChatLayout';

// Pages
import HomePage from './pages/defaultPages/HomePage';
import JobPage from './pages/defaultPages/JobPage';
import JobDetailPage from './pages/defaultPages/JobDetailPage';
import CompanyPage from './pages/defaultPages/CompanyPage';
import CompanyDetailPage from './pages/defaultPages/CompanyDetailPage';
import AboutUsPage from './pages/defaultPages/AboutUsPage';
import JobsByCareerPage from './pages/defaultPages/JobsByCareerPage';
import JobsByCityPage from './pages/defaultPages/JobsByCityPage';
import JobsByJobTypePage from './pages/defaultPages/JobsByJobTypePage';
import NotificationPage from './pages/defaultPages/NotificationPage';

// Auth Pages
import JobSeekerLogin from './pages/authPages/JobSeekerLogin';
import JobSeekerSignUp from './pages/authPages/JobSeekerSignUp';
import EmployerLogin from './pages/authPages/EmployerLogin';
import EmployerSignUp from './pages/authPages/EmployerSignUp';
import ForgotPasswordPage from './pages/authPages/ForgotPasswordPage';
import ResetPasswordPage from './pages/authPages/ResetPasswordPage';
import EmailVerificationRequiredPage from './pages/authPages/EmailVerificationRequiredPage';

// Job Seeker Pages
import JobSeekerAccountPage from './pages/jobSeekerPages/AccountPage';
import JobSeekerProfilePage from './pages/jobSeekerPages/ProfilePage';
import JobSeekerDashboardPage from './pages/jobSeekerPages/DashboardPage';
import JobSeekerMyJobPage from './pages/jobSeekerPages/MyJobPage';
import JobSeekerMyCompanyPage from './pages/jobSeekerPages/MyCompanyPage';
import JobSeekerOnlineProfilePage from './pages/jobSeekerPages/OnlineProfilePage';
import JobSeekerAttachedProfilePage from './pages/jobSeekerPages/AttachedProfilePage';

// Employer Pages
import EmployerAccountPage from './pages/employerPages/AccountPage';
import EmployerCompanyPage from './pages/employerPages/CompanyPage';
import EmployerDashboardPage from './pages/employerPages/DashboardPage';
import EmployerJobPostPage from './pages/employerPages/JobPostPage';
import EmployerProfilePage from './pages/employerPages/ProfilePage';
import EmployerProfileDetailPage from './pages/employerPages/ProfileDetailPage';
import EmployerProfileAppliedPage from './pages/employerPages/ProfileAppliedPage';
import EmployerSavedProfilePage from './pages/employerPages/SavedProfilePage';
import EmployerSettingPage from './pages/employerPages/SettingPage';

// Chat Pages
import ChatPage from './pages/chatPages/ChatPage';

// Error Pages
import NotFoundPage from './pages/errorsPage/NotFoundPage';
import ForbiddenPage from './pages/errorsPage/ForbiddenPage';
import SystemErrorPage from './pages/errorsPage/SystemErrorPage';

// Redux
import { useSelector } from 'react-redux';

function App() {
  const { isAuthenticated, currentUser } = useSelector((state) => state.user);

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<HomePage />} />
          <Route path="jobs" element={<JobPage />} />
          <Route path="jobs/:id" element={<JobDetailPage />} />
          <Route path="companies" element={<CompanyPage />} />
          <Route path="companies/:id" element={<CompanyDetailPage />} />
          <Route path="about-us" element={<AboutUsPage />} />
          <Route path="careers/:careerId" element={<JobsByCareerPage />} />
          <Route path="cities/:cityId" element={<JobsByCityPage />} />
          <Route path="job-types/:jobTypeId" element={<JobsByJobTypePage />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/auth" element={<DefaultLayout />}>
          <Route path="job-seeker/login" element={<JobSeekerLogin />} />
          <Route path="job-seeker/signup" element={<JobSeekerSignUp />} />
          <Route path="employer/login" element={<EmployerLogin />} />
          <Route path="employer/signup" element={<EmployerSignUp />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
          <Route path="email-verification-required" element={<EmailVerificationRequiredPage />} />
        </Route>

        {/* Job Seeker Routes */}
        <Route path="/job-seeker" element={<JobSeekerLayout />}>
          <Route path="account" element={<JobSeekerAccountPage />} />
          <Route path="profile" element={<JobSeekerProfilePage />} />
          <Route path="dashboard" element={<JobSeekerDashboardPage />} />
          <Route path="my-jobs" element={<JobSeekerMyJobPage />} />
          <Route path="my-companies" element={<JobSeekerMyCompanyPage />} />
          <Route path="online-profile" element={<JobSeekerOnlineProfilePage />} />
          <Route path="attached-profile" element={<JobSeekerAttachedProfilePage />} />
        </Route>

        {/* Employer Routes */}
        <Route path="/employer" element={<EmployerLayout />}>
          <Route path="account" element={<EmployerAccountPage />} />
          <Route path="company" element={<EmployerCompanyPage />} />
          <Route path="dashboard" element={<EmployerDashboardPage />} />
          <Route path="job-post" element={<EmployerJobPostPage />} />
          <Route path="profile" element={<EmployerProfilePage />} />
          <Route path="profile/:id" element={<EmployerProfileDetailPage />} />
          <Route path="applied-profiles" element={<EmployerProfileAppliedPage />} />
          <Route path="saved-profiles" element={<EmployerSavedProfilePage />} />
          <Route path="settings" element={<EmployerSettingPage />} />
        </Route>

        {/* Chat Routes */}
        <Route path="/chat" element={<ChatLayout />}>
          <Route index element={<ChatPage />} />
        </Route>

        {/* Notification Route */}
        <Route path="/notifications" element={<DefaultLayout />}>
          <Route index element={<NotificationPage />} />
        </Route>

        {/* Error Routes */}
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="/500" element={<SystemErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
