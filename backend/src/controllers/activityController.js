// Activity management controller
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/**
 * Search activities with filters
 * GET /api/activities/search
 */
async function searchActivities(req, res) {
  try {
    const { query, type, cityId, minCost, maxCost, minDuration, skip = 0, take = 20 } = req.query;

    const where = {};

    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ];
    }

    if (type) {
      where.type = type;
    }

    if (cityId) {
      where.cityId = cityId;
    }

    if (minCost || maxCost) {
      where.estimatedCost = {};
      if (minCost) where.estimatedCost.gte = parseFloat(minCost);
      if (maxCost) where.estimatedCost.lte = parseFloat(maxCost);
    }

    if (minDuration) {
      where.duration = { gte: parseInt(minDuration) };
    }

    const activities = await prisma.activity.findMany({
      where,
      include: {
        city: true,
      },
      skip: parseInt(skip),
      take: parseInt(take),
      orderBy: { rating: "desc" },
    });

    const total = await prisma.activity.count({ where });

    return res.status(200).json({
      success: true,
      data: activities,
      pagination: {
        total,
        skip: parseInt(skip),
        take: parseInt(take),
      },
    });
  } catch (error) {
    console.error("Search activities error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Add activity to trip itinerary
 * POST /api/trips/:tripId/activities
 */
async function addActivityToTrip(req, res) {
  try {
    const { tripId } = req.params;
    const { tripStopId, activityId, scheduledDate, startTime, endTime, cost, notes } = req.body;
    const userId = req.userId;

    // Verify trip ownership
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Get next order
    const maxOrder = await prisma.tripActivity.findFirst({
      where: { tripId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = (maxOrder?.order || 0) + 1;

    const tripActivity = await prisma.tripActivity.create({
      data: {
        tripId,
        tripStopId,
        activityId,
        scheduledDate: new Date(scheduledDate),
        startTime: startTime ? new Date(startTime) : null,
        endTime: endTime ? new Date(endTime) : null,
        cost: parseFloat(cost) || 0,
        notes: notes || null,
        order: nextOrder,
      },
      include: {
        activity: true,
        tripStop: { include: { city: true } },
      },
    });

    return res.status(201).json({
      success: true,
      message: "Activity added to trip",
      data: tripActivity,
    });
  } catch (error) {
    console.error("Add activity error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get trip itinerary (all activities organized by day/city)
 * GET /api/trips/:tripId/itinerary
 */
async function getTripItinerary(req, res) {
  try {
    const { tripId } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
    });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const activities = await prisma.tripActivity.findMany({
      where: { tripId },
      include: {
        activity: true,
        tripStop: { include: { city: true } },
      },
      orderBy: [{ scheduledDate: "asc" }, { startTime: "asc" }],
    });

    // Group by date
    const itinerary = {};
    activities.forEach((activity) => {
      const date = activity.scheduledDate.toISOString().split("T")[0];
      if (!itinerary[date]) {
        itinerary[date] = [];
      }
      itinerary[date].push(activity);
    });

    return res.status(200).json({
      success: true,
      data: itinerary,
    });
  } catch (error) {
    console.error("Get itinerary error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Remove activity from trip
 * DELETE /api/trips/:tripId/activities/:activityId
 */
async function removeActivityFromTrip(req, res) {
  try {
    const { tripId, activityId } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await prisma.tripActivity.delete({
      where: { id: activityId },
    });

    return res.status(200).json({
      success: true,
      message: "Activity removed from trip",
    });
  } catch (error) {
    console.error("Remove activity error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  searchActivities,
  addActivityToTrip,
  getTripItinerary,
  removeActivityFromTrip,
};
