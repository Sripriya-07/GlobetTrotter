// Seed data for development and testing
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.sharedTrip.deleteMany();
  await prisma.tripActivity.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.tripStop.deleteMany();
  await prisma.budgetItem.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.city.deleteMany();
  await prisma.user.deleteMany();

  // Create cities
  const cities = await prisma.city.createMany({
    data: [
      {
        name: "Paris",
        country: "France",
        region: "Europe",
        costIndex: 75,
        imageUrl: "https://via.placeholder.com/400x300?text=Paris",
        latitude: 48.8566,
        longitude: 2.3522,
        description: "City of Light - iconic landmarks and culture",
        popularity: 95,
      },
      {
        name: "Tokyo",
        country: "Japan",
        region: "Asia",
        costIndex: 80,
        imageUrl: "https://via.placeholder.com/400x300?text=Tokyo",
        latitude: 35.6762,
        longitude: 139.6503,
        description: "Vibrant mix of ancient tradition and modern innovation",
        popularity: 92,
      },
      {
        name: "Barcelona",
        country: "Spain",
        region: "Europe",
        costIndex: 65,
        imageUrl: "https://via.placeholder.com/400x300?text=Barcelona",
        latitude: 41.3851,
        longitude: 2.1734,
        description: "Architecture, beaches, and Catalan culture",
        popularity: 88,
      },
      {
        name: "New York",
        country: "USA",
        region: "North America",
        costIndex: 85,
        imageUrl: "https://via.placeholder.com/400x300?text=NewYork",
        latitude: 40.7128,
        longitude: -74.006,
        description: "The city that never sleeps",
        popularity: 94,
      },
      {
        name: "Bangkok",
        country: "Thailand",
        region: "Asia",
        costIndex: 35,
        imageUrl: "https://via.placeholder.com/400x300?text=Bangkok",
        latitude: 13.7563,
        longitude: 100.5018,
        description: "Ancient temples and vibrant street life",
        popularity: 85,
      },
      {
        name: "Dubai",
        country: "UAE",
        region: "Middle East",
        costIndex: 70,
        imageUrl: "https://via.placeholder.com/400x300?text=Dubai",
        latitude: 25.2048,
        longitude: 55.2708,
        description: "Luxury shopping, beaches, and desert adventures",
        popularity: 87,
      },
      {
        name: "Rome",
        country: "Italy",
        region: "Europe",
        costIndex: 60,
        imageUrl: "https://via.placeholder.com/400x300?text=Rome",
        latitude: 41.9028,
        longitude: 12.4964,
        description: "Ancient history, art, and exquisite cuisine",
        popularity: 93,
      },
      {
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        costIndex: 30,
        imageUrl: "https://via.placeholder.com/400x300?text=Bali",
        latitude: -8.6705,
        longitude: 115.2126,
        description: "Beaches, temples, and tropical paradise",
        popularity: 89,
      },
    ],
  });

  console.log("✅ Cities created");

  // Get all cities for reference
  const allCities = await prisma.city.findMany();
  const cityMap = {};
  allCities.forEach((city) => {
    cityMap[city.name] = city.id;
  });

  // Create activities for each city
  const activitiesData = [
    // Paris
    {
      cityName: "Paris",
      activities: [
        {
          name: "Eiffel Tower Tour",
          description: "Iconic monument with panoramic city views",
          type: "sightseeing",
          estimatedCost: 25,
          duration: 120,
          rating: 4.8,
        },
        {
          name: "Louvre Museum",
          description: "World's largest art museum",
          type: "culture",
          estimatedCost: 20,
          duration: 240,
          rating: 4.7,
        },
        {
          name: "Seine River Cruise",
          description: "Evening cruise through Paris",
          type: "relaxation",
          estimatedCost: 15,
          duration: 75,
          rating: 4.6,
        },
        {
          name: "French Cuisine Class",
          description: "Learn to cook authentic French dishes",
          type: "food",
          estimatedCost: 80,
          duration: 180,
          rating: 4.9,
        },
      ],
    },
    // Tokyo
    {
      cityName: "Tokyo",
      activities: [
        {
          name: "Senso-ji Temple Visit",
          description: "Ancient Buddhist temple in Asakusa",
          type: "culture",
          estimatedCost: 10,
          duration: 90,
          rating: 4.7,
        },
        {
          name: "Shibuya Crossing Experience",
          description: "World's busiest pedestrian crossing",
          type: "sightseeing",
          estimatedCost: 0,
          duration: 60,
          rating: 4.8,
        },
        {
          name: "Sushi Making Workshop",
          description: "Hands-on sushi preparation lesson",
          type: "food",
          estimatedCost: 100,
          duration: 150,
          rating: 4.9,
        },
        {
          name: "Mount Fuji Day Trip",
          description: "Day trip to iconic Mount Fuji",
          type: "adventure",
          estimatedCost: 120,
          duration: 480,
          rating: 4.8,
        },
      ],
    },
    // Barcelona
    {
      cityName: "Barcelona",
      activities: [
        {
          name: "Sagrada Familia Tour",
          description: "Gaudí's masterpiece basilica",
          type: "culture",
          estimatedCost: 30,
          duration: 150,
          rating: 4.8,
        },
        {
          name: "Beach Day at Barceloneta",
          description: "Relax at beautiful city beach",
          type: "relaxation",
          estimatedCost: 10,
          duration: 240,
          rating: 4.5,
        },
        {
          name: "Barcelona Food Tour",
          description: "Tapas and local cuisine exploration",
          type: "food",
          estimatedCost: 60,
          duration: 180,
          rating: 4.8,
        },
      ],
    },
  ];

  for (const cityData of activitiesData) {
    const cityId = cityMap[cityData.cityName];
    if (cityId) {
      for (const activity of cityData.activities) {
        await prisma.activity.create({
          data: {
            ...activity,
            cityId,
            imageUrl: "https://via.placeholder.com/300x200?text=" + activity.name.replace(" ", "+"),
          },
        });
      }
    }
  }

  console.log("✅ Activities created");

  // Create sample user
  const bcrypt = require("bcrypt");
  const hashedPassword = await bcrypt.hash("password123", 10);

  const user = await prisma.user.create({
    data: {
      email: "demo@globetrotter.com",
      password: hashedPassword,
      firstName: "John",
      lastName: "Traveler",
      language: "en",
    },
  });

  console.log("✅ Sample user created:", user.email);

  // Create sample trip
  const trip = await prisma.trip.create({
    data: {
      userId: user.id,
      name: "European Summer Adventure",
      description: "3-week journey through Europe's best cities",
      budget: 5000,
      currency: "USD",
      startDate: new Date("2024-06-01"),
      endDate: new Date("2024-06-21"),
      isPublic: true,
    },
  });

  console.log("✅ Sample trip created");

  // Add stops to trip
  const parisCity = await prisma.city.findUnique({ where: { name: "Paris" } });
  const barcelonaCity = await prisma.city.findUnique({ where: { name: "Barcelona" } });
  const romeCity = await prisma.city.findUnique({ where: { name: "Rome" } });

  const tripStops = await prisma.tripStop.createMany({
    data: [
      {
        tripId: trip.id,
        cityId: parisCity.id,
        arrivalDate: new Date("2024-06-01"),
        departureDate: new Date("2024-06-08"),
        order: 1,
        notes: "Stay in Marais district",
      },
      {
        tripId: trip.id,
        cityId: barcelonaCity.id,
        arrivalDate: new Date("2024-06-08"),
        departureDate: new Date("2024-06-15"),
        order: 2,
        notes: "Beach time and Gaudí architecture",
      },
      {
        tripId: trip.id,
        cityId: romeCity.id,
        arrivalDate: new Date("2024-06-15"),
        departureDate: new Date("2024-06-21"),
        order: 3,
        notes: "History and pasta",
      },
    ],
  });

  console.log("✅ Trip stops created");

  // Add activities to trip
  const parisActivities = await prisma.activity.findMany({
    where: { city: { name: "Paris" } },
    take: 2,
  });

  const parisStop = await prisma.tripStop.findFirst({
    where: { tripId: trip.id, city: { name: "Paris" } },
  });

  for (const activity of parisActivities) {
    await prisma.tripActivity.create({
      data: {
        tripId: trip.id,
        tripStopId: parisStop.id,
        activityId: activity.id,
        scheduledDate: new Date("2024-06-03"),
        startTime: new Date("2024-06-03T10:00:00"),
        endTime: new Date("2024-06-03T12:00:00"),
        cost: activity.estimatedCost,
      },
    });
  }

  console.log("✅ Activities added to trip");

  // Create budget items
  await prisma.budgetItem.createMany({
    data: [
      {
        tripId: trip.id,
        category: "accommodation",
        description: "Hotel in Paris (7 nights)",
        amount: 1200,
      },
      {
        tripId: trip.id,
        category: "transport",
        description: "Flight tickets",
        amount: 800,
      },
      {
        tripId: trip.id,
        category: "food",
        description: "Meals and dining",
        amount: 1500,
      },
      {
        tripId: trip.id,
        category: "activities",
        description: "Tours and attractions",
        amount: 600,
      },
    ],
  });

  console.log("✅ Budget items created");

  // Create shared trip
  const sharedTrip = await prisma.sharedTrip.create({
    data: {
      tripId: trip.id,
      userId: user.id,
      shareCode: "SHARE-ABC123XYZ",
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true,
    },
  });

  console.log("✅ Shared trip created with code:", sharedTrip.shareCode);

  console.log("\n✅ Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
