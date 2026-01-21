import express from "express";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
  createBrand,
  updateBrand,
  deleteBrand,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllOrders,
  updateOrderStatus,
  getDashboardStats,
  getAllUsers,
  toggleUserStatus,
} from "../controllers/adminController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(requireAdmin);

// ============================================
// DASHBOARD & STATISTICS
// ============================================

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Admin
 */
router.get("/stats", getDashboardStats);

// ============================================
// PRODUCT MANAGEMENT
// ============================================

/**
 * @route   GET /api/admin/products/all
 * @desc    Get all products (including inactive)
 * @access  Admin
 */
router.get("/products/all", getAllProducts);

/**
 * @route   POST /api/admin/products
 * @desc    Create new product
 * @access  Admin
 */
router.post("/products", createProduct);

/**
 * @route   PUT /api/admin/products/:id
 * @desc    Update product
 * @access  Admin
 */
router.put("/products/:id", updateProduct);

/**
 * @route   DELETE /api/admin/products/:id
 * @desc    Delete product
 * @access  Admin
 */
router.delete("/products/:id", deleteProduct);

/**
 * @route   PATCH /api/admin/products/:id/toggle
 * @desc    Toggle product active status
 * @access  Admin
 */
router.patch("/products/:id/toggle", toggleProductStatus);

// ============================================
// BRAND MANAGEMENT
// ============================================

/**
 * @route   POST /api/admin/brands
 * @desc    Create new brand
 * @access  Admin
 */
router.post("/brands", createBrand);

/**
 * @route   PUT /api/admin/brands/:id
 * @desc    Update brand
 * @access  Admin
 */
router.put("/brands/:id", updateBrand);

/**
 * @route   DELETE /api/admin/brands/:id
 * @desc    Delete brand
 * @access  Admin
 */
router.delete("/brands/:id", deleteBrand);

// ============================================
// CATEGORY MANAGEMENT
// ============================================

/**
 * @route   POST /api/admin/categories
 * @desc    Create new category
 * @access  Admin
 */
router.post("/categories", createCategory);

/**
 * @route   PUT /api/admin/categories/:id
 * @desc    Update category
 * @access  Admin
 */
router.put("/categories/:id", updateCategory);

/**
 * @route   DELETE /api/admin/categories/:id
 * @desc    Delete category
 * @access  Admin
 */
router.delete("/categories/:id", deleteCategory);

// ============================================
// ORDER MANAGEMENT
// ============================================

/**
 * @route   GET /api/admin/orders
 * @desc    Get all orders
 * @access  Admin
 */
router.get("/orders", getAllOrders);

/**
 * @route   PATCH /api/admin/orders/:id/status
 * @desc    Update order status
 * @access  Admin
 */
router.patch("/orders/:id/status", updateOrderStatus);

// ============================================
// USER MANAGEMENT
// ============================================

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Admin
 */
router.get("/users", getAllUsers);

/**
 * @route   PATCH /api/admin/users/:id/toggle
 * @desc    Toggle user active status
 * @access  Admin
 */
router.patch("/users/:id/toggle", toggleUserStatus);

export default router;
