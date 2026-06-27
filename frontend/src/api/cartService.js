import API from './axios';

export const getCart = () => API.get('/cart');
export const addToCart = (data) => API.post('/cart', data);
export const updateQty = (id, data) => API.put(`/cart/${id}`, data);
export const clearCart = () => API.delete('/cart');
