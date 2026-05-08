const trimTrailingSlash = (value = '') => value.replace(/\/+$/, '');

const rawApiUrl = process.env.EXPO_PUBLIC_API_URL;

export const API_BASE_URL = trimTrailingSlash(rawApiUrl || 'http://192.168.1.4:5000/api');

export const isApiConfigured = Boolean(rawApiUrl);

export const isLocalhostUrl = /localhost|127\.0\.0\.1/.test(API_BASE_URL);
