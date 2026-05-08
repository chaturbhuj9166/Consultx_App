import axios from 'axios';
import { getToken } from '../services/storage';
import { API_BASE_URL, isLocalhostUrl } from '../config/apiConfig';
import { getApiErrorMessage } from '../utils/apiError';

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000
});

api.interceptors.request.use(async (config) => {
  if (isLocalhostUrl) {
    throw new Error('EXPO_PUBLIC_API_URL must not use localhost for a physical device.');
  }

  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const normalizedError = error;
    normalizedError.userMessage = getApiErrorMessage(error);

    if (error?.response?.status === 401 && unauthorizedHandler) {
      await unauthorizedHandler();
    }

    return Promise.reject(normalizedError);
  }
);

export default api;
