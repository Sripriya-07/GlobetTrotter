// Validation rules for API inputs
const { body, param, query, validationResult } = require("express-validator");

// Email validation pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// User validation rules
const validateSignup = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),
  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),
];

const validateLogin = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

const validateUpdateProfile = [
  body("firstName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("First name cannot be empty"),
  body("lastName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Last name cannot be empty"),
  body("language")
    .optional()
    .isIn(["en", "es", "fr", "de", "ja", "zh"])
    .withMessage("Invalid language"),
];

// Trip validation rules
const validateCreateTrip = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Trip name is required"),
  body("startDate")
    .isISO8601()
    .withMessage("Valid start date is required"),
  body("endDate")
    .isISO8601()
    .withMessage("Valid end date is required"),
  body("description")
    .optional()
    .trim(),
  body("budget")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Budget must be a positive number"),
];

const validateUpdateTrip = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Trip name cannot be empty"),
  body("description")
    .optional()
    .trim(),
  body("budget")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Budget must be a positive number"),
];

// Trip Stop validation
const validateCreateTripStop = [
  body("cityId").notEmpty().withMessage("City ID is required"),
  body("arrivalDate")
    .isISO8601()
    .withMessage("Valid arrival date is required"),
  body("departureDate")
    .isISO8601()
    .withMessage("Valid departure date is required"),
];

// Activity validation
const validateCreateActivity = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Activity name is required"),
  body("type")
    .isIn(["sightseeing", "food", "adventure", "culture", "shopping", "relaxation"])
    .withMessage("Invalid activity type"),
  body("estimatedCost")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Cost must be positive"),
  body("duration")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Duration must be positive"),
];

// Budget Item validation
const validateCreateBudgetItem = [
  body("category")
    .isIn(["accommodation", "transport", "food", "activities", "other"])
    .withMessage("Invalid budget category"),
  body("amount")
    .isFloat({ min: 0 })
    .withMessage("Amount must be positive"),
  body("description")
    .optional()
    .trim(),
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

module.exports = {
  validateSignup,
  validateLogin,
  validateUpdateProfile,
  validateCreateTrip,
  validateUpdateTrip,
  validateCreateTripStop,
  validateCreateActivity,
  validateCreateBudgetItem,
  handleValidationErrors,
};
