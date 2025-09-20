import api from './api';

export const productoraService = {
  getAll: () => api.get('/productoras'),
  getById: (id) => api.get(`/productoras/${id}`),
  create: (data) => api.post('/productoras', data),
  update: (id, data) => api.put(`/productoras/${id}`, data),
  delete: (id) => api.delete(`/productoras/${id}`),
};