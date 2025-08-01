import httpRequest from '../utils/httpRequest';

const careerService = {
  // Get all careers
  getCareers: () => {
    return httpRequest.get('/api/careers');
  },

  // Get top careers
  getTopCareers: () => {
    return httpRequest.get('/api/careers');
  },

  // Get career by ID
  getCareerById: (id) => {
    return httpRequest.get(`/api/careers/${id}`);
  },

  // Create new career
  createCareer: (careerData) => {
    return httpRequest.post('/api/careers', careerData);
  },

  // Update career
  updateCareer: (id, careerData) => {
    return httpRequest.put(`/api/careers/${id}`, careerData);
  },

  // Delete career
  deleteCareer: (id) => {
    return httpRequest.delete(`/api/careers/${id}`);
  },

  // Search careers
  searchCareers: (params) => {
    return httpRequest.get('/api/careers', { params });
  }
};

export default careerService; 