/**
 * Middleware to check if user has admin role
 * Must be used after authMiddleware
 */
export const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin privileges required.",
    });
  }

  next();
};

/**
 * Middleware to check if user has customer role
 * Must be used after authMiddleware
 */
export const requireCustomer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  if (req.user.role !== "CUSTOMER") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Customer account required.",
    });
  }

  next();
};
