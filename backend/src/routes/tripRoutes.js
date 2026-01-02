// Trip routes
const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");
const tripStopController = require("../controllers/tripStopController");
const activityController = require("../controllers/activityController");
const budgetController = require("../controllers/budgetController");
const { authenticateToken } = require("../middleware/auth");
const {
  validateCreateTrip,
  validateUpdateTrip,
  validateCreateTripStop,
  validateCreateActivity,
  validateCreateBudgetItem,
  handleValidationErrors,
} = require("../utils/validators");

// All trip routes require authentication
router.use(authenticateToken);

// Trip CRUD operations
router.post("/", validateCreateTrip, handleValidationErrors, tripController.createTrip);
router.get("/", tripController.getAllTrips);
router.get("/:id", tripController.getTripById);
router.put("/:id", validateUpdateTrip, handleValidationErrors, tripController.updateTrip);
router.delete("/:id", tripController.deleteTrip);

// Trip stops (cities)
router.post("/:tripId/stops", validateCreateTripStop, handleValidationErrors, tripStopController.createTripStop);
router.get("/:tripId/stops", tripStopController.getTripStops);
router.put("/:tripId/stops/:stopId", tripStopController.updateTripStop);
router.delete("/:tripId/stops/:stopId", tripStopController.deleteTripStop);

// Activities in trip
router.post("/:tripId/activities", validateCreateActivity, handleValidationErrors, activityController.addActivityToTrip);
router.get("/:tripId/itinerary", activityController.getTripItinerary);
router.delete("/:tripId/activities/:activityId", activityController.removeActivityFromTrip);

// Budget
router.post("/:tripId/budget", validateCreateBudgetItem, handleValidationErrors, budgetController.addBudgetItem);
router.get("/:tripId/budget", budgetController.getBudgetBreakdown);
router.delete("/:tripId/budget/:itemId", budgetController.deleteBudgetItem);

module.exports = router;
