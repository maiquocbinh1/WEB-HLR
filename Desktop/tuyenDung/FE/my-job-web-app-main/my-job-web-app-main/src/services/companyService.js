import httpRequest from '../utils/httpRequest';

const companyService = {
  // Get all companies
  getCompanies: () => {
    return httpRequest.get('/api/companies');
  },

  // Get top companies for carousel
  getTopCompanies: () => {
    return httpRequest.get('/api/companies');
  },

  // Get company by ID
  getCompanyById: (id) => {
    return httpRequest.get(`/api/companies/${id}`);
  },

  // Create new company
  createCompany: (companyData) => {
    return httpRequest.post('/api/companies', companyData);
  },

  // Update company
  updateCompany: (id, companyData) => {
    return httpRequest.put(`/api/companies/${id}`, companyData);
  },

  // Delete company
  deleteCompany: (id) => {
    return httpRequest.delete(`/api/companies/${id}`);
  },

  // Search companies
  searchCompanies: (params) => {
    return httpRequest.get('/api/companies', { params });
  }
};

export default companyService;
