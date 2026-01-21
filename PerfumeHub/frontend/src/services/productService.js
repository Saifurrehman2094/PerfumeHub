import api from "./api";

export const productService = {
  // Get all products with filters
  getAllProducts: async (params = {}) => {
    const response = await api.get("/products", { params });
    return response.data;
  },

  // Get single product by slug
  getProductBySlug: async (slug) => {
    const response = await api.get(`/products/${slug}`);
    return response.data;
  },

  // Get featured products
  getFeaturedProducts: async (limit = 8) => {
    const response = await api.get("/products/featured", { params: { limit } });
    return response.data;
  },

  // Get all brands
  getBrands: async () => {
    const response = await api.get("/brands");
    return response.data;
  },

  // Get all categories
  getCategories: async () => {
    const response = await api.get("/categories");
    return response.data;
  },
};
