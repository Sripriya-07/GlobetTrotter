// Activity routes
const express = require("express");
const router = express.Router();
const activityController = require("../controllers/activityController");

// Public routes - search activities (no auth required)
router.get("/search", activityController.searchActivities);

module.exports = router;
