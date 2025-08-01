import httpRequest from '../utils/httpRequest';

const resumeService = {
  // Get all resumes
  getResumes: () => {
    return httpRequest.get('/api/resumes');
  },

  // Get resume by ID
  getResumeById: (id) => {
    return httpRequest.get(`/api/resumes/${id}`);
  },

  // Create new resume
  createResume: (resumeData) => {
    return httpRequest.post('/api/resumes', resumeData);
  },

  // Update resume
  updateResume: (id, resumeData) => {
    return httpRequest.put(`/api/resumes/${id}`, resumeData);
  },

  // Delete resume
  deleteResume: (id) => {
    return httpRequest.delete(`/api/resumes/${id}`);
  },

  // Search resumes
  searchResumes: (params) => {
    return httpRequest.get('/api/resumes', { params });
  }
};

export default resumeService;
