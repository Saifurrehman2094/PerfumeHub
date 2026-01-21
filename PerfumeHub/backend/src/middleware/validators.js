import { body } from "express-validator";

/**
 * Validation rules for user registration
 */
export const registerValidation = [
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required")
    .isLength({ max: 50 })
    .withMessage("First name cannot exceed 50 characters"),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required")
    .isLength({ max: 50 })
    .withMessage("Last name cannot exceed 50 characters"),

  body("phone")
    .optional()
    .trim()
    .matches(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,7}$/)
    .withMessage("Please provide a valid phone number"),
];

/**
 * Validation rules for user login
 */
export const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),
];

/**
 * Validation rules for adding to cart
 */
export const addToCartValidation = [
  body("productId")
    .isInt({ min: 1 })
    .withMessage("Valid product ID is required"),

  body("quantity")
    .isInt({ min: 1, max: 100 })
    .withMessage("Quantity must be between 1 and 100"),
];

/**
 * Validation rules for updating cart item
 */
export const updateCartValidation = [
  body("quantity")
    .isInt({ min: 1, max: 100 })
    .withMessage("Quantity must be between 1 and 100"),
];

/**
 * Validation rules for creating order
 */
export const createOrderValidation = [
  body("shippingFullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required"),

  body("shippingPhone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required"),

  body("shippingAddress").trim().notEmpty().withMessage("Address is required"),

  body("shippingCity").trim().notEmpty().withMessage("City is required"),

  body("shippingPostalCode")
    .trim()
    .notEmpty()
    .withMessage("Postal code is required"),

  body("notes").optional().trim(),
];

/**
 * Middleware to check validation results
 */
import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};
