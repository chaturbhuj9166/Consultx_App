import api from '../api/client';

export const punchInRequest = async () => {
  const { data } = await api.post('/punchin');
  return data;
};

export const punchOutRequest = async () => {
  const { data } = await api.post('/punchout');
  return data;
};

export const getAttendanceHistory = async ({ month, year } = {}) => {
  const { data } = await api.get('/attendance-history', {
    params: { month, year }
  });
  return Array.isArray(data.records) ? data.records : [];
};
