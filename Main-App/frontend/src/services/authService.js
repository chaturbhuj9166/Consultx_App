import api from '../api/client';

export const loginRequest = async (username, password) => {
  const { data } = await api.post('/login', {
    username: username.trim(),
    password
  });
  return data;
};

export const registerRequest = async (username, password) => {
  const { data } = await api.post('/register', {
    username: username.trim(),
    password
  });
  return data;
};

export const currentUserRequest = async () => {
  const { data } = await api.get('/me');
  return data;
};

export const healthRequest = async () => {
  const { data } = await api.get('/health');
  return data;
};
