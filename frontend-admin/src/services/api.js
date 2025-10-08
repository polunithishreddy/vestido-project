import axios from 'axios';

const API = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' 
});

API.interceptors.request.use((req) => {
  if (localStorage.getItem('adminInfo')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('adminInfo')).token}`;
  }
  return req;
});

// Auth
export const login = (formData) => API.post('/auth/login', formData);

// Admin-specific routes
export const getAllUsers = () => API.get('/admin/users');
export const getAllProducts = () => API.get('/admin/products');
export const getAllOrders = () => API.get('/admin/orders');
export const updateUserStatus = (id, status) => API.put(`/admin/users/${id}/status`, { status });

export default API;