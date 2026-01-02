// Sharing controller - handle public shareable trips
const { PrismaClient } = require("@prisma/client");
const crypto = require("crypto");

const prisma = new PrismaClient();

/**
 * Generate share link for trip
 * POST /api/trips/:tripId/share
 */
async function createShareLink(req, res) {
  try {
    const { tripId } = req.params;
    const { expiresInDays } = req.body;
    const userId = req.userId;

    // Verify trip ownership
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Generate unique share code
    const shareCode = "SHARE-" + crypto.randomBytes(12).toString("hex").toUpperCase();

    // Calculate expiry date
    const expiresAt = expiresInDays
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // Default 30 days

    // Check if share link already exists
    const existingShare = await prisma.sharedTrip.findFirst({
      where: { tripId, isActive: true },
    });

    let sharedTrip;
    if (existingShare) {
      sharedTrip = await prisma.sharedTrip.update({
        where: { id: existingShare.id },
        data: { shareCode, expiresAt, isActive: true },
      });
    } else {
      sharedTrip = await prisma.sharedTrip.create({
        data: {
          tripId,
          userId,
          shareCode,
          expiresAt,
          isActive: true,
        },
      });
    }

    const shareUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/shared/${shareCode}`;

    return res.status(201).json({
      success: true,
      message: "Share link created",
      data: {
        shareCode,
        shareUrl,
        expiresAt,
      },
    });
  } catch (error) {
    console.error("Create share link error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get shared trip by share code (public endpoint)
 * GET /api/shared/:shareCode
 */
async function getSharedTrip(req, res) {
  try {
    const { shareCode } = req.params;

    const sharedTrip = await prisma.sharedTrip.findUnique({
      where: { shareCode },
      include: {
        trip: {
          include: {
            stops: {
              include: {
                city: true,
                activities: {
                  include: { activity: true },
                },
              },
              orderBy: { order: "asc" },
            },
            budgetItems: true,
          },
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profilePhoto: true,
          },
        },
      },
    });

    if (!sharedTrip) {
      return res.status(404).json({
        success: false,
        message: "Shared trip not found",
      });
    }

    // Check if share link is still active
    if (!sharedTrip.isActive) {
      return res.status(403).json({
        success: false,
        message: "Share link is inactive",
      });
    }

    // Check if share link has expired
    if (sharedTrip.expiresAt && new Date() > sharedTrip.expiresAt) {
      return res.status(403).json({
        success: false,
        message: "Share link has expired",
      });
    }

    return res.status(200).json({
      success: true,
      data: sharedTrip,
    });
  } catch (error) {
    console.error("Get shared trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Disable share link
 * PUT /api/trips/:tripId/share/disable
 */
async function disableShareLink(req, res) {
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

    const sharedTrip = await prisma.sharedTrip.findFirst({
      where: { tripId, userId },
    });

    if (!sharedTrip) {
      return res.status(404).json({
        success: false,
        message: "Share link not found",
      });
    }

    await prisma.sharedTrip.update({
      where: { id: sharedTrip.id },
      data: { isActive: false },
    });

    return res.status(200).json({
      success: true,
      message: "Share link disabled",
    });
  } catch (error) {
    console.error("Disable share link error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Copy/Clone a shared trip for current user
 * POST /api/shared/:shareCode/copy
 */
async function copySharedTrip(req, res) {
  try {
    const { shareCode } = req.params;
    const userId = req.userId;

    const sharedTrip = await prisma.sharedTrip.findUnique({
      where: { shareCode },
      include: { trip: true },
    });

    if (!sharedTrip) {
      return res.status(404).json({
        success: false,
        message: "Shared trip not found",
      });
    }

    // Create copy of trip
    const originalTrip = sharedTrip.trip;
    const newTrip = await prisma.trip.create({
      data: {
        userId,
        name: `${originalTrip.name} (Copy)`,
        description: originalTrip.description,
        startDate: originalTrip.startDate,
        endDate: originalTrip.endDate,
        budget: originalTrip.budget,
        currency: originalTrip.currency,
      },
    });

    // Copy stops and activities
    const stops = await prisma.tripStop.findMany({
      where: { tripId: originalTrip.id },
      include: { activities: true },
    });

    for (const stop of stops) {
      const newStop = await prisma.tripStop.create({
        data: {
          tripId: newTrip.id,
          cityId: stop.cityId,
          arrivalDate: stop.arrivalDate,
          departureDate: stop.departureDate,
          order: stop.order,
          notes: stop.notes,
        },
      });

      // Copy activities
      for (const activity of stop.activities) {
        await prisma.tripActivity.create({
          data: {
            tripId: newTrip.id,
            tripStopId: newStop.id,
            activityId: activity.activityId,
            scheduledDate: activity.scheduledDate,
            startTime: activity.startTime,
            endTime: activity.endTime,
            cost: activity.cost,
            notes: activity.notes,
            order: activity.order,
          },
        });
      }
    }

    return res.status(201).json({
      success: true,
      message: "Trip copied successfully",
      data: { tripId: newTrip.id },
    });
  } catch (error) {
    console.error("Copy shared trip error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  createShareLink,
  getSharedTrip,
  disableShareLink,
  copySharedTrip,
};
