// Authentication routes
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { authenticateToken } = require("../middleware/auth");
const {
  validateSignup,
  validateLogin,
  validateUpdateProfile,
  handleValidationErrors,
} = require("../utils/validators");

// Public routes
router.post("/signup", validateSignup, handleValidationErrors, authController.signup);
router.post("/login", validateLogin, handleValidationErrors, authController.login);

// Protected routes
router.get("/profile", authenticateToken, authController.getProfile);
router.put("/profile", authenticateToken, validateUpdateProfile, handleValidationErrors, authController.updateProfile);
router.delete("/account", authenticateToken, authController.deleteAccount);

module.exports = router;
