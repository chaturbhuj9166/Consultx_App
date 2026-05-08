export const getApiErrorMessage = (error, fallback = 'Request failed. Please try again.') => {
  if (error?.userMessage) {
    return error.userMessage;
  }

  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  if (error?.code === 'ECONNABORTED') {
    return 'Request timed out. Check your network and try again.';
  }

  if (error?.message === 'Network Error') {
    return 'Network error. Make sure your phone and computer are on the same Wi-Fi and the backend is running.';
  }

  return error?.message || fallback;
};
