import express from "express";
import {
  createOrder,
  getUserOrders,
  getOrderById,
} from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { createOrderValidation, validate } from "../middleware/validators.js";

const router = express.Router();

// All order routes require authentication
router.use(authMiddleware);

/**
 * @route   POST /api/orders
 * @desc    Create order from cart
 * @access  Protected
 */
router.post("/", createOrderValidation, validate, createOrder);

/**
 * @route   GET /api/orders
 * @desc    Get user's orders
 * @access  Protected
 */
router.get("/", getUserOrders);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order details
 * @access  Protected
 */
router.get("/:id", getOrderById);

export default router;
