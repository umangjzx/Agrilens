import apiClient from './client';

export const getFarms = () => apiClient.get('/farms').then((r) => r.data.farms);
export const createFarm = (payload) => apiClient.post('/farms', payload).then((r) => r.data.farm);
export const updateFarm = (id, payload) => apiClient.put(`/farms/${id}`, payload).then((r) => r.data.farm);
export const deleteFarm = (id) => apiClient.delete(`/farms/${id}`).then((r) => r.data);
