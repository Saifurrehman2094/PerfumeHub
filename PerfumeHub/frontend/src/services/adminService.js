import api from "./api";

const adminService = {
  // Dashboard Statistics
  getDashboardStats: async () => {
    const response = await api.get("/admin/stats");
    return response.data;
  },

  // Product Management
  getAllProducts: async (params = {}) => {
    const response = await api.get("/admin/products/all", { params });
    return response.data;
  },

  createProduct: async (productData) => {
    const response = await api.post("/admin/products", productData);
    return response.data;
  },

  updateProduct: async (id, productData) => {
    const response = await api.put(`/admin/products/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await api.delete(`/admin/products/${id}`);
    return response.data;
  },

  toggleProductStatus: async (id) => {
    const response = await api.patch(`/admin/products/${id}/toggle`);
    return response.data;
  },

  // Brand Management
  createBrand: async (brandData) => {
    const response = await api.post("/admin/brands", brandData);
    return response.data;
  },

  updateBrand: async (id, brandData) => {
    const response = await api.put(`/admin/brands/${id}`, brandData);
    return response.data;
  },

  deleteBrand: async (id) => {
    const response = await api.delete(`/admin/brands/${id}`);
    return response.data;
  },

  // Category Management
  createCategory: async (categoryData) => {
    const response = await api.post("/admin/categories", categoryData);
    return response.data;
  },

  updateCategory: async (id, categoryData) => {
    const response = await api.put(`/admin/categories/${id}`, categoryData);
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await api.delete(`/admin/categories/${id}`);
    return response.data;
  },

  // Order Management
  getAllOrders: async (params = {}) => {
    const response = await api.get("/admin/orders", { params });
    return response.data;
  },

  updateOrderStatus: async (id, status) => {
    const response = await api.patch(`/admin/orders/${id}/status`, { status });
    return response.data;
  },

  // User Management
  getAllUsers: async (params = {}) => {
    const response = await api.get("/admin/users", { params });
    return response.data;
  },

  toggleUserStatus: async (id) => {
    const response = await api.patch(`/admin/users/${id}/toggle`);
    return response.data;
  },
};

export default adminService;
