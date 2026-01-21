import express from "express";
import {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
  getBrands,
  getCategories,
} from "../controllers/productController.js";

const router = express.Router();

/**
 * @route   GET /api/products/featured
 * @desc    Get featured products
 * @access  Public
 */
router.get("/featured", getFeaturedProducts);

/**
 * @route   GET /api/products
 * @desc    Get all products with filters
 * @access  Public
 */
router.get("/", getProducts);

/**
 * @route   GET /api/products/:slug
 * @desc    Get single product by slug
 * @access  Public
 */
router.get("/:slug", getProductBySlug);

export default router;
