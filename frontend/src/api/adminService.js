import API from './axios';

export const getAdminStats = () => API.get('/admin/stats');
export const getAllOrders = () => API.get('/admin/orders');
export const getAllProducts = () => API.get('/admin/products');
export const createProduct = (data) => API.post('/admin/products', data);
export const updateProduct = (id, data) => API.put(`/admin/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/admin/products/${id}`);
export const getAllUsers = () => API.get('/admin/users');
