// Authentication middleware to protect routes
const { verifyToken, getTokenFromHeader } = require("../utils/jwt");

/**
 * Middleware to verify JWT token and attach user to request
 * Applied to protected routes
 */
async function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    const token = getTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided. Please log in.",
      });
    }

    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || "Invalid token",
    });
  }
}

/**
 * Optional authentication - sets userId if token exists
 */
function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    const token = getTokenFromHeader(authHeader);

    if (token) {
      const decoded = verifyToken(token);
      req.userId = decoded.userId;
    }
  } catch (error) {
    // Silently fail, userId remains undefined
  }

  next();
}

module.exports = {
  authenticateToken,
  optionalAuth,
};
