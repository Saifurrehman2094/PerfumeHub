import express from "express";
import { getBrands, getCategories } from "../controllers/productController.js";

const router = express.Router();

/**
 * @route   GET /api/brands
 * @desc    Get all brands
 * @access  Public
 */
router.get("/", getBrands);

export default router;
