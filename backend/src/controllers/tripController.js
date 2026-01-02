// Trip management controller
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/**
 * Create a new trip
 * POST /api/trips
 */
async function createTrip(req, res) {
  try {
    const { name, description, startDate, endDate, budget, currency } = req.body;
    const userId = req.userId;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date",
      });
    }

    const trip = await prisma.trip.create({
      data: {
        userId,
        name,
        description: description || null,
        startDate: start,
        endDate: end,
        budget: parseFloat(budget) || 0,
        currency: currency || "USD",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Trip created successfully",
      data: trip,
    });
  } catch (error) {
    console.error("Create trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get all trips for current user
 * GET /api/trips
 */
async function getAllTrips(req, res) {
  try {
    const userId = req.userId;
    const { skip = 0, take = 10 } = req.query;

    const trips = await prisma.trip.findMany({
      where: { userId, deletedAt: null },
      include: {
        stops: {
          include: { city: true },
          orderBy: { order: "asc" },
        },
        _count: {
          select: { activities: true, budgetItems: true },
        },
      },
      skip: parseInt(skip),
      take: parseInt(take),
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.trip.count({
      where: { userId, deletedAt: null },
    });

    return res.status(200).json({
      success: true,
      data: trips,
      pagination: {
        total,
        skip: parseInt(skip),
        take: parseInt(take),
      },
    });
  } catch (error) {
    console.error("Get trips error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get single trip by ID
 * GET /api/trips/:id
 */
async function getTripById(req, res) {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({
      where: { id },
      include: {
        stops: {
          include: {
            city: true,
            activities: {
              include: { activity: true },
              orderBy: { scheduledDate: "asc" },
            },
          },
          orderBy: { order: "asc" },
        },
        budgetItems: {
          orderBy: { date: "desc" },
        },
      },
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    // Verify ownership
    if (trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      data: trip,
    });
  } catch (error) {
    console.error("Get trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Update trip details
 * PUT /api/trips/:id
 */
async function updateTrip(req, res) {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { name, description, budget, currency, startDate, endDate } = req.body;

    const trip = await prisma.trip.findUnique({ where: { id } });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    if (trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (budget) updateData.budget = parseFloat(budget);
    if (currency) updateData.currency = currency;
    if (startDate) updateData.startDate = new Date(startDate);
    if (endDate) updateData.endDate = new Date(endDate);

    const updatedTrip = await prisma.trip.update({
      where: { id },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: "Trip updated successfully",
      data: updatedTrip,
    });
  } catch (error) {
    console.error("Update trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Delete a trip
 * DELETE /api/trips/:id
 */
async function deleteTrip(req, res) {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id } });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    if (trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Soft delete
    await prisma.trip.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return res.status(200).json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.error("Delete trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  createTrip,
  getAllTrips,
  getTripById,
  updateTrip,
  deleteTrip,
};
