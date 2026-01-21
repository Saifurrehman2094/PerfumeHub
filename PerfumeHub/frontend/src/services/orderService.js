import api from "./api";

export const orderService = {
  // Create order from cart
  createOrder: async (shippingData) => {
    const response = await api.post("/orders", shippingData);
    return response.data;
  },

  // Get user's orders
  getMyOrders: async (page = 1, limit = 10) => {
    const response = await api.get("/orders", { params: { page, limit } });
    return response.data;
  },

  // Get single order details
  getOrderById: async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  },
};
