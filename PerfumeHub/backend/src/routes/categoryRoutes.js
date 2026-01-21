import express from "express";
import { getCategories } from "../controllers/productController.js";

const router = express.Router();

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get("/", getCategories);

export default router;
