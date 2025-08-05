import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

export const volunteerAPI = {
  getAllVolunteers: () => api.get('/volunteers'),
  getVolunteerById: (id) => api.get(`/volunteers/${id}`),
  createVolunteer: (data) => api.post('/volunteers', data),
  updateVolunteer: (id, data) => api.put(`/volunteers/${id}`, data),
  deleteVolunteer: (id) => api.delete(`/volunteers/${id}`),
  searchVolunteers: (name) => api.get(`/volunteers/search/name?name=${name}`),
};

export const internAPI = {
  getAllInterns: () => api.get('/interns'),
  getInternById: (id) => api.get(`/interns/${id}`),
  createIntern: (data) => api.post('/interns', data),
  updateIntern: (id, data) => api.put(`/interns/${id}`, data),
  deleteIntern: (id) => api.delete(`/interns/${id}`),
  searchInterns: (name) => api.get(`/interns/search/name?name=${name}`),
};