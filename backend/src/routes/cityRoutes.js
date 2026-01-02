// City routes
const express = require("express");
const router = express.Router();
const cityController = require("../controllers/cityController");

// Public routes - no authentication required
router.get("/search", cityController.searchCities);
router.get("/popular", cityController.getPopularCities);
router.get("/:id", cityController.getCityById);

module.exports = router;
