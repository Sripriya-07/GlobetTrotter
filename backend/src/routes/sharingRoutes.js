// Sharing routes
const express = require("express");
const router = express.Router();
const sharingController = require("../controllers/sharingController");
const { authenticateToken, optionalAuth } = require("../middleware/auth");

// Public endpoint - get shared trip
router.get("/:shareCode", sharingController.getSharedTrip);

// Public endpoint - copy shared trip (optional auth)
router.post("/:shareCode/copy", optionalAuth, sharingController.copySharedTrip);

// Protected endpoints
router.post("/trips/:tripId/share", authenticateToken, sharingController.createShareLink);
router.put("/trips/:tripId/share/disable", authenticateToken, sharingController.disableShareLink);

module.exports = router;
