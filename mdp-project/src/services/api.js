import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mdp_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('mdp_user');
      localStorage.removeItem('mdp_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
};

// ── SYSTÈMES D'INFORMATION ────────────────────────────────────────────────────
export const siAPI = {
  getAll: (division = '') => api.get(`/systemes-information?division=${division}`),
  create: (data) => api.post('/systemes-information', data),
  update: (id, data) => api.put(`/systemes-information/${id}`, data),
  delete: (id) => api.delete(`/systemes-information/${id}`),
  getGuides: () => api.get('/systemes-information/guides'),
  addGuide: (formData) => api.post('/systemes-information/guides', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteGuide: (id) => api.delete(`/systemes-information/guides/${id}`),
};

// ── SERVEURS ──────────────────────────────────────────────────────────────────
export const serveurAPI = {
  getAll: (type = '') => api.get(`/serveurs?type=${type}`),
  create: (data) => api.post('/serveurs', data),
  update: (id, data) => api.put(`/serveurs/${id}`, data),
  delete: (id) => api.delete(`/serveurs/${id}`),
  getGuides: () => api.get('/serveurs/guides'),
  addGuide: (formData) => api.post('/serveurs/guides', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteGuide: (id) => api.delete(`/serveurs/guides/${id}`),
};

// ── SWITCHES ──────────────────────────────────────────────────────────────────
export const switchAPI = {
  getAll: (switchName = '') => api.get(`/switches?switch=${switchName}`),
  create: (data) => api.post('/switches', data),
  update: (id, data) => api.put(`/switches/${id}`, data),
  delete: (id) => api.delete(`/switches/${id}`),
  getGuides: () => api.get('/switches/guides'),
  addGuide: (formData) => api.post('/switches/guides', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteGuide: (id) => api.delete(`/switches/guides/${id}`),
};

// ── AAL / CITRIX ──────────────────────────────────────────────────────────────
export const aalAPI = {
  getAll: (citrix = '') => api.get(`/aals?citrix=${citrix}`),
  create: (data) => api.post('/aals', data),
  update: (id, data) => api.put(`/aals/${id}`, data),
  delete: (id) => api.delete(`/aals/${id}`),
  getGuides: () => api.get('/aals/guides'),
  addGuide: (formData) => api.post('/aals/guides', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteGuide: (id) => api.delete(`/aals/guides/${id}`),
};

// ── ARCHITECTURE ──────────────────────────────────────────────────────────────
export const archAPI = {
  get: () => api.get('/architecture'),
  upload: (formData) => api.post('/architecture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export default api;
