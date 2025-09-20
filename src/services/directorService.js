import api from './api';

export const directorService = {
  getAll: () => api.get('/directores'),
  getById: (id) => api.get(`/directores/${id}`),
  create: (data) => api.post('/directores', data),
  update: (id, data) => api.put(`/directores/${id}`, data),
  delete: (id) => api.delete(`/directores/${id}`),
};