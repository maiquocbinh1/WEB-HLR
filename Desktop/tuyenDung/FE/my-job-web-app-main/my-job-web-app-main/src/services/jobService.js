import httpRequest from '../utils/httpRequest';

const jobService = {
  // Get all jobs
  getJobs: () => {
    return httpRequest.get('/api/jobs');
  },

  // Get urgent jobs
  getUrgentJobs: () => {
    return httpRequest.get('/api/jobs');
  },

  // Get job by ID
  getJobById: (id) => {
    return httpRequest.get(`/api/jobs/${id}`);
  },

  // Create new job
  createJob: (jobData) => {
    return httpRequest.post('/api/jobs', jobData);
  },

  // Update job
  updateJob: (id, jobData) => {
    return httpRequest.put(`/api/jobs/${id}`, jobData);
  },

  // Delete job
  deleteJob: (id) => {
    return httpRequest.delete(`/api/jobs/${id}`);
  },

  // Search jobs
  searchJobs: (params) => {
    return httpRequest.get('/api/jobs', { params });
  }
};

export default jobService;
