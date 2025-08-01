import httpRequest from '../utils/httpRequest';

const commonService = {
  // Get cities
  getCities: () => {
    return httpRequest.get('/api/cities');
  },

  // Get careers
  getCareers: () => {
    return httpRequest.get('/api/careers');
  },

  // Get job types
  getJobTypes: () => {
    return httpRequest.get('/api/job-types');
  },

  // Get districts
  getDistricts: () => {
    return httpRequest.get('/api/districts');
  },

  // Get experience levels
  getExperienceLevels: () => {
    return httpRequest.get('/api/experience-levels');
  },

  // Get education levels
  getEducationLevels: () => {
    return httpRequest.get('/api/education-levels');
  },

  // Get company sizes
  getCompanySizes: () => {
    return httpRequest.get('/api/company-sizes');
  }
};

export default commonService;
