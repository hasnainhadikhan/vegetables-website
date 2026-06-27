import API from './axios';

export const createRazorpayOrder = (data) => API.post('/payments/razorpay/order', data);
export const verifyPayment = (data) => API.post('/payments/razorpay/verify', data);
