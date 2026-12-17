import { local, session } from '../utils/browserStorage';
import axios from 'axios';

const TOKEN_KEY = 'irlam_token';

export function getStoredToken() {
  return local.getItem(TOKEN_KEY) || session.getItem(TOKEN_KEY);
}

export function storeToken(token, remember = true) {
  local.removeItem(TOKEN_KEY);
  session.removeItem(TOKEN_KEY);
  if (!(remember && local.setItem(TOKEN_KEY, token)) && !session.setItem(TOKEN_KEY, token)) {
    throw new Error('Browser storage is unavailable. Enable site storage to sign in.');
  }
}

export function clearStoredToken() {
  local.removeItem(TOKEN_KEY);
  session.removeItem(TOKEN_KEY);
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401 && getStoredToken()) {
      // Stale/expired token — clear it so the app falls back to signed-out state.
      const url = error.config?.url || '';
      if (!url.includes('/auth/login') && !url.includes('/users/change-password') &&
          error.config?.headers?.Authorization === 'Bearer ' + getStoredToken()) {
        clearStoredToken();
        window.dispatchEvent(new Event('irlam:expired'));
      }
    }
    return Promise.reject(error);
  }
);

export function apiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || fallback;
}

export default api;
