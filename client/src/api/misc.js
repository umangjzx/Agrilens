import apiClient from './client';

export const submitContact = (payload) => apiClient.post('/contact', payload).then((r) => r.data);
export const subscribeNewsletter = (email) => apiClient.post('/newsletter', { email }).then((r) => r.data);
