import API from './axios';

export const getPriceForUser = (productId) => API.get(`/prices/${productId}`);
