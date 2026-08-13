import apiClient from './client';

export const uploadScan = (file, cropType) => {
  const form = new FormData();
  form.append('image', file);
  if (cropType) form.append('cropType', cropType);
  return apiClient.post('/scans', form, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data.scan);
};
export const getMyScans = () => apiClient.get('/scans/mine').then((r) => r.data.scans);
