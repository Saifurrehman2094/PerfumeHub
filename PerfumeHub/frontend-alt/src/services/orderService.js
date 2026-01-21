import api from './api';

export const orderService = {
  createOrder: async (shippingData) => {
    const response = await api.post('/orders', shippingData);
    return response.data;
  },

  getMyOrders: async (page = 1, limit = 10) => {
    const response = await api.get('/orders', { params: { page, limit } });
    return response.data;
  },

  getOrderById: async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  },
};
