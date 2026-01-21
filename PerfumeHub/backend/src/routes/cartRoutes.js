import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  addToCartValidation,
  updateCartValidation,
  validate,
} from "../middleware/validators.js";

const router = express.Router();

// All cart routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/cart
 * @desc    Get user's cart
 * @access  Protected
 */
router.get("/", getCart);

/**
 * @route   POST /api/cart/items
 * @desc    Add item to cart
 * @access  Protected
 */
router.post("/items", addToCartValidation, validate, addToCart);

/**
 * @route   PUT /api/cart/items/:id
 * @desc    Update cart item quantity
 * @access  Protected
 */
router.put("/items/:id", updateCartValidation, validate, updateCartItem);

/**
 * @route   DELETE /api/cart/items/:id
 * @desc    Remove item from cart
 * @access  Protected
 */
router.delete("/items/:id", removeFromCart);

/**
 * @route   DELETE /api/cart
 * @desc    Clear cart
 * @access  Protected
 */
router.delete("/", clearCart);

export default router;
