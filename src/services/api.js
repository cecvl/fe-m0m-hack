import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth and role headers to all requests
api.interceptors.request.use((config) => {
  const userPhone = localStorage.getItem('userPhone');
  const userRole = localStorage.getItem('userRole');

  if (userPhone) {
    config.headers['x-user-phone'] = userPhone;
  }
  if (userRole) {
    config.headers['x-user-role'] = userRole;
  }

  return config;
});

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - clear auth
      localStorage.removeItem('userPhone');
      localStorage.removeItem('userRole');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

// Auth Endpoints
export const authService = {
  signup: (data) => api.post('/api/auth/signup', data),
  login: (data) => api.post('/api/auth/login', data),
  getProfile: () => api.get('/api/auth/me'),
  updateProfile: (data) => api.put('/api/auth/profile', data),
  verifySeller: (data) => api.post('/api/auth/verify-seller', data),
};

// Listings Endpoints
export const listingService = {
  createListing: (data) => api.post('/api/listings', data),
  getListings: (params) => api.get('/api/listings', { params }),
  searchListings: (query, params) => api.get('/api/listings', { params: { ...params, q: query } }),
};

// Orders Endpoints
export const orderService = {
  createOrder: (data) => api.post('/api/orders', data),
  getOrder: (id) => api.get(`/api/orders/${id}`),
  getSellerOrders: () => api.get('/api/seller/orders'),
  markDispatched: (id) => api.post(`/api/orders/${id}/dispatch`),
  markDelivered: (id) => api.post(`/api/orders/${id}/delivered`),
  confirmReceipt: (id, data) => api.post(`/api/orders/${id}/confirm`, data),
};

// Payments Endpoints
export const paymentService = {
  initiateStkPush: (data) => api.post('/api/payments/stk/initiate', data),
  callbackHandler: (data) => api.post('/api/payments/stk/callback', data),
};

// Admin Endpoints
export const adminService = {
  getState: () => api.get('/api/admin/state'),
  getReconciliation: () => api.get('/api/admin/reconciliation'),
  autoRelease: () => api.post('/api/admin/escrow/auto-release'),
  getDeliveries: () => api.get('/api/admin/deliveries'),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
