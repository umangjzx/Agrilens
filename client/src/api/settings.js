import apiClient from './client';

export const updateProfile = (payload) => apiClient.put('/settings/profile', payload).then((r) => r.data.user);
export const changePassword = (payload) => apiClient.put('/settings/password', payload).then((r) => r.data);
