# GlobeTrotter Backend

Node.js and Express-based backend API for the GlobeTrotter travel planning application.

## Features

- JWT-based authentication
- RESTful API endpoints
- PostgreSQL database with Prisma ORM
- Input validation and error handling
- User management and profiles
- Trip CRUD operations
- Itinerary management
- Budget tracking
- City and activity search
- Shareable public trips

## Setup

### Prerequisites

- Node.js 18+
- PostgreSQL 12+

### Installation

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/globetrotter"
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### Running

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `DELETE /api/auth/account` - Delete account

### Trips
- `GET /api/trips` - Get all user trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Trip Stops (Cities)
- `POST /api/trips/:tripId/stops` - Add city to trip
- `GET /api/trips/:tripId/stops` - Get all cities
- `PUT /api/trips/:tripId/stops/:stopId` - Update stop
- `DELETE /api/trips/:tripId/stops/:stopId` - Remove city

### Activities
- `GET /api/activities/search` - Search activities
- `POST /api/trips/:tripId/activities` - Add activity to trip
- `GET /api/trips/:tripId/itinerary` - Get day-wise itinerary
- `DELETE /api/trips/:tripId/activities/:activityId` - Remove activity

### Budget
- `POST /api/trips/:tripId/budget` - Add expense
- `GET /api/trips/:tripId/budget` - Get budget breakdown
- `DELETE /api/trips/:tripId/budget/:itemId` - Delete expense

### Cities
- `GET /api/cities/search` - Search cities
- `GET /api/cities/popular` - Get popular cities
- `GET /api/cities/:id` - Get city details

### Sharing
- `POST /api/shared/trips/:tripId/share` - Create share link
- `GET /api/shared/:shareCode` - View shared trip
- `POST /api/shared/:shareCode/copy` - Copy shared trip
- `PUT /api/shared/trips/:tripId/share/disable` - Disable sharing

## Database Schema

### Key Tables
- **User** - User accounts
- **Trip** - Trip documents
- **City** - City catalog
- **TripStop** - Cities within a trip
- **Activity** - Activity catalog
- **TripActivity** - Activities within a trip
- **BudgetItem** - Expenses
- **SharedTrip** - Public sharing links

## Development

### Seeding Data
```bash
npm run prisma:seed
```

Demo User:
- Email: demo@globetrotter.com
- Password: password123

## Deployment

The application is ready for deployment to Heroku, AWS, DigitalOcean, etc.

### Deployment Checklist
- [ ] Update `.env` with production values
- [ ] Set `NODE_ENV=production`
- [ ] Run database migrations: `npx prisma migrate deploy`
- [ ] Configure HTTPS
- [ ] Set up proper CORS origins
- [ ] Enable rate limiting
- [ ] Set up logging and monitoring
