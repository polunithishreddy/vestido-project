import axios from 'axios';

const API = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' 
});

// This part is the "interceptor". It runs before every single request.
// It's responsible for finding the user's token in local storage
// and attaching it to the request's Authorization header.
API.interceptors.request.use((req) => {
  // We look for 'userInfo' which is where we store the customer's login data
  if (localStorage.getItem('userInfo')) {
    // If it exists, we parse it to get the token and add it to the header
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('userInfo')).token}`;
  }
  return req;
});

// --- All your API functions ---

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchProducts = () => API.get('/products');
export const fetchProductById = (id) => API.get(`/products/${id}`);

// This is the function we are trying to use
export const createProductReview = (productId, reviewData) => API.post(`/products/${productId}/reviews`, reviewData);

export const createOrder = (orderData) => API.post('/orders', orderData);
export const getMyOrders = () => API.get('/orders/myorders');

export default API;