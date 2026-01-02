// City search controller
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/**
 * Search cities with filters
 * GET /api/cities/search
 */
async function searchCities(req, res) {
  try {
    const { query, country, region, minCost, maxCost, skip = 0, take = 20 } = req.query;

    const where = {};

    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { country: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ];
    }

    if (country) {
      where.country = { contains: country, mode: "insensitive" };
    }

    if (region) {
      where.region = { contains: region, mode: "insensitive" };
    }

    if (minCost || maxCost) {
      where.costIndex = {};
      if (minCost) where.costIndex.gte = parseFloat(minCost);
      if (maxCost) where.costIndex.lte = parseFloat(maxCost);
    }

    const cities = await prisma.city.findMany({
      where,
      include: {
        _count: { select: { activities: true } },
      },
      skip: parseInt(skip),
      take: parseInt(take),
      orderBy: { popularity: "desc" },
    });

    const total = await prisma.city.count({ where });

    return res.status(200).json({
      success: true,
      data: cities,
      pagination: {
        total,
        skip: parseInt(skip),
        take: parseInt(take),
      },
    });
  } catch (error) {
    console.error("Search cities error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get city by ID with activities
 * GET /api/cities/:id
 */
async function getCityById(req, res) {
  try {
    const { id } = req.params;

    const city = await prisma.city.findUnique({
      where: { id },
      include: {
        activities: {
          orderBy: { rating: "desc" },
        },
      },
    });

    if (!city) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: city,
    });
  } catch (error) {
    console.error("Get city error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

/**
 * Get popular cities
 * GET /api/cities/popular
 */
async function getPopularCities(req, res) {
  try {
    const { limit = 10 } = req.query;

    const cities = await prisma.city.findMany({
      orderBy: { popularity: "desc" },
      take: parseInt(limit),
      include: {
        _count: { select: { activities: true } },
      },
    });

    return res.status(200).json({
      success: true,
      data: cities,
    });
  } catch (error) {
    console.error("Get popular cities error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  searchCities,
  getCityById,
  getPopularCities,
};
