import apiClient from './client';

export const sendChatMessage = (payload) => apiClient.post('/chat', payload).then((r) => r.data);
export const getChatHistory = (sessionId) => apiClient.get(`/chat/${sessionId}`).then((r) => r.data.history);
export const clearChatHistory = (sessionId) => apiClient.delete(`/chat/${sessionId}`).then((r) => r.data);
