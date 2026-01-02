// Trip stops (cities in trip) controller
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/**
 * Add a city stop to trip
 * POST /api/trips/:tripId/stops
 */
async function createTripStop(req, res) {
  try {
    const { tripId } = req.params;
    const { cityId, arrivalDate, departureDate, notes } = req.body;
    const userId = req.userId;

    // Verify trip ownership
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Get next order number
    const maxOrder = await prisma.tripStop.findFirst({
      where: { tripId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = (maxOrder?.order || 0) + 1;

    const tripStop = await prisma.tripStop.create({
      data: {
        tripId,
        cityId,
        arrivalDate: new Date(arrivalDate),
        departureDate: new Date(departureDate),
        order: nextOrder,
        notes: notes || null,
      },
      include: { city: true },
    });

    return res.status(201).json({
      success: true,
      message: "City added to trip",
      data: tripStop,
    });
  } catch (error) {
    console.error("Create trip stop error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get all stops for a trip
 * GET /api/trips/:tripId/stops
 */
async function getTripStops(req, res) {
  try {
    const { tripId } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const stops = await prisma.tripStop.findMany({
      where: { tripId },
      include: {
        city: true,
        activities: {
          include: { activity: true },
        },
      },
      orderBy: { order: "asc" },
    });

    return res.status(200).json({
      success: true,
      data: stops,
    });
  } catch (error) {
    console.error("Get trip stops error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Update trip stop
 * PUT /api/trips/:tripId/stops/:stopId
 */
async function updateTripStop(req, res) {
  try {
    const { tripId, stopId } = req.params;
    const { arrivalDate, departureDate, notes, order } = req.body;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const updateData = {};
    if (arrivalDate) updateData.arrivalDate = new Date(arrivalDate);
    if (departureDate) updateData.departureDate = new Date(departureDate);
    if (notes !== undefined) updateData.notes = notes;
    if (order !== undefined) updateData.order = order;

    const tripStop = await prisma.tripStop.update({
      where: { id: stopId },
      data: updateData,
      include: { city: true },
    });

    return res.status(200).json({
      success: true,
      message: "Stop updated successfully",
      data: tripStop,
    });
  } catch (error) {
    console.error("Update trip stop error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Delete trip stop
 * DELETE /api/trips/:tripId/stops/:stopId
 */
async function deleteTripStop(req, res) {
  try {
    const { tripId, stopId } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await prisma.tripStop.delete({
      where: { id: stopId },
    });

    return res.status(200).json({
      success: true,
      message: "Stop deleted successfully",
    });
  } catch (error) {
    console.error("Delete trip stop error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  createTripStop,
  getTripStops,
  updateTripStop,
  deleteTripStop,
};
