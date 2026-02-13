
import axios from 'axios';
import { Property, Lead } from '../types';

const API_BASE_URL = 'https://estate-server-rv7f.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject({ ...error, message });
  }
);

export const propertyService = {
  getAll: () => api.get<Property[]>('/properties').then(res => res.data),
  getById: (id: string) => api.get<Property>(`/properties/${id}`).then(res => res.data),
  create: (data: Partial<Property>) => api.post<Property>('/properties', data).then(res => res.data),
  update: (id: string, data: Partial<Property>) => api.put<Property>(`/properties/${id}`, data).then(res => res.data),
  delete: (id: string) => api.delete(`/properties/${id}`).then(res => res.data),
};

export const leadService = {
  getAll: () => api.get<Lead[]>('/leads').then(res => res.data),
  delete: (id: string) => api.delete(`/leads/${id}`).then(res => res.data),
};

export default api;
