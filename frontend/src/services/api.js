import axios from 'axios';

// Create an Axios instance with base URL
const api = axios.create({
  baseURL: '', // Using empty string so relative paths are handled by Vite's dev-server proxy
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to automatically add JWT tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle token expiry / unauthenticated requests
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Auto logout if unauthorized
      console.warn('[API Client] Unauthorized request - logging out...');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login only if not already there to prevent infinite loops
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register') && window.location.pathname !== '/') {
        window.location.href = '/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
