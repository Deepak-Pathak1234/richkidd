import axios from 'axios';

export const API_BASE_URL = String(
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

let fallbackCsrfToken = '';

export function setFallbackCsrfToken(token) {
  fallbackCsrfToken = token || '';
}

function getCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=')[1]) : '';
}

export const http = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use((config) => {
  const method = (config.method || 'get').toUpperCase();
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrf = getCookie('richkidd_csrf') || fallbackCsrfToken;
    if (csrf) {
      config.headers['X-CSRF-Token'] = csrf;
    }
  }
  return config;
});

export function extractApiError(error, fallback = 'Something went wrong. Please try again.') {
  const serverMessage = error?.response?.data?.message;
  if (serverMessage && typeof serverMessage === 'string') {
    return serverMessage;
  }

  if (error?.code === 'ECONNABORTED') {
    return 'The request timed out. Please check your connection and try again.';
  }

  if (error?.message === 'Network Error' || !error?.response) {
    return 'Unable to connect to the server right now. Please check your internet connection.';
  }

  if (error?.response?.status >= 500) {
    return 'Our server is momentarily busy. Please try again in a moment.';
  }

  return fallback;
}
