// Budget management controller
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/**
 * Add budget item to trip
 * POST /api/trips/:tripId/budget
 */
async function addBudgetItem(req, res) {
  try {
    const { tripId } = req.params;
    const { category, description, amount, currency } = req.body;
    const userId = req.userId;

    // Verify trip ownership
    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const budgetItem = await prisma.budgetItem.create({
      data: {
        tripId,
        category,
        description: description || null,
        amount: parseFloat(amount),
        currency: currency || "USD",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Budget item added",
      data: budgetItem,
    });
  } catch (error) {
    console.error("Add budget item error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get budget breakdown for trip
 * GET /api/trips/:tripId/budget
 */
async function getBudgetBreakdown(req, res) {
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

    const budgetItems = await prisma.budgetItem.findMany({
      where: { tripId },
      orderBy: { date: "desc" },
    });

    // Calculate breakdown by category
    const breakdown = {
      accommodation: 0,
      transport: 0,
      food: 0,
      activities: 0,
      other: 0,
    };

    let totalSpent = 0;

    budgetItems.forEach((item) => {
      breakdown[item.category] = (breakdown[item.category] || 0) + item.amount;
      totalSpent += item.amount;
    });

    // Calculate cost per day
    const startDate = new Date(trip.startDate);
    const endDate = new Date(trip.endDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const costPerDay = days > 0 ? totalSpent / days : 0;

    // Check if over budget
    const isOverBudget = totalSpent > trip.budget;

    return res.status(200).json({
      success: true,
      data: {
        budgetItems,
        breakdown,
        totalSpent,
        budgetLimit: trip.budget,
        costPerDay: Math.round(costPerDay * 100) / 100,
        remainingBudget: trip.budget - totalSpent,
        isOverBudget,
        percentageUsed: Math.round((totalSpent / trip.budget) * 100),
      },
    });
  } catch (error) {
    console.error("Get budget breakdown error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Delete budget item
 * DELETE /api/trips/:tripId/budget/:itemId
 */
async function deleteBudgetItem(req, res) {
  try {
    const { tripId, itemId } = req.params;
    const userId = req.userId;

    const trip = await prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await prisma.budgetItem.delete({
      where: { id: itemId },
    });

    return res.status(200).json({
      success: true,
      message: "Budget item deleted",
    });
  } catch (error) {
    console.error("Delete budget item error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  addBudgetItem,
  getBudgetBreakdown,
  deleteBudgetItem,
};
