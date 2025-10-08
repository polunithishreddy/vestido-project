import axios from 'axios';

const API = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' 
});

API.interceptors.request.use((req) => {
  if (localStorage.getItem('sellerInfo')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('sellerInfo')).token}`;
  }
  return req;
});
// Auth
export const login = (formData) => API.post('/auth/login', formData);

// Products
export const fetchMyProducts = () => API.get('/products?seller=me'); // A placeholder, logic handled by backend
export const createProduct = (productData) => API.post('/products', productData);
export const getMyProducts = () => API.get('/products/myproducts');
// ADD THIS NEW FUNCTION
export const getSellerOrders = () => API.get('/orders/seller');
// Orders
export const fetchMyOrders = () => API.get('/orders?seller=me'); // A placeholder

export default API;