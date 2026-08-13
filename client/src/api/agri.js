import apiClient from './client';

export const getCropRecommendation = (payload) => apiClient.post('/crop-recommendation', payload).then((r) => r.data);
export const getSoilAnalysis = (payload) => apiClient.post('/soil-analysis', payload).then((r) => r.data);
export const getIrrigation = (payload) => apiClient.post('/irrigation', payload).then((r) => r.data);
export const getYieldPrediction = (payload) => apiClient.post('/yield-prediction', payload).then((r) => r.data);
export const getWeather = (city) => apiClient.get('/weather', { params: { city } }).then((r) => r.data);
export const getMarket = () => apiClient.get('/market').then((r) => r.data);
export const getSchemes = (params) => apiClient.get('/schemes', { params }).then((r) => r.data);
