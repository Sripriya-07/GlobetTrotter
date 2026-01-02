# GlobeTrotter - Empowering Personalized Travel Planning

A complete, production-ready travel planning web application that allows users to plan customized multi-city trips with itineraries, activities, budgets, timelines, and sharing features.

## Project Overview

GlobeTrotter is a full-stack application built with modern technologies:

- **Frontend**: React 18 with Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based
- **Hosting Ready**: Docker-compatible, deployment-ready

## Features Implemented

✅ **Authentication**
- Secure login & signup with JWT tokens
- Password hashing with bcrypt
- Protected routes
- User profile management

✅ **Trip Management**
- Create, read, update, delete trips
- Multi-city itinerary builder
- Drag-and-drop reordering (database structure ready)
- Trip metadata (dates, budget, description)

✅ **City & Activity Management**
- Browse 8+ pre-seeded popular cities
- Search cities by name, country, cost index
- Browse activities by type and duration
- Rating system and activity costs
- City popularity and cost index

✅ **Itinerary Building**
- Add multiple cities to a trip
- Assign arrival/departure dates
- Add activities to specific dates and cities
- Day-wise view of all activities
- Activity cost tracking

✅ **Budget & Expense Tracking**
- Add expenses by category (accommodation, transport, food, activities, other)
- Auto-calculate total spent and remaining budget
- Cost breakdown by category (pie chart)
- Budget alerts when over-budget
- Cost per day calculations

✅ **Public Sharing**
- Generate unique shareable links with expiry
- Read-only public trip view
- Copy/clone shared trips to your account
- Social sharing ready (copy link functionality)

✅ **User Management**
- User profiles with customizable info
- Language preferences
- Account deletion (soft delete)
- Session management

✅ **Dashboard**
- Upcoming trips overview
- Popular destination recommendations
- Trip statistics
- Quick access to trip details

## Project Structure

```
GlobeTrotter/
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth & validation
│   │   ├── utils/           # JWT, password, validators
│   │   └── index.js         # Server entry point
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.js          # Sample data
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── frontend/                # React Application
    ├── src/
    │   ├── pages/           # Page components
    │   ├── components/      # Reusable UI components
    │   ├── context/         # Auth context
    │   ├── utils/           # API client, helpers
    │   ├── App.js           # Main routing
    │   ├── index.js         # React entry
    │   └── index.css        # Tailwind styles
    ├── public/
    │   └── index.html
    ├── tailwind.config.js
    ├── package.json
    └── README.md
```

## Quick Start

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL database URL

# Setup database
npx prisma generate
npx prisma migrate dev
npx prisma db seed

# Run development server
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start development server
npm start
# App runs on http://localhost:3000
```

### Login with Demo Account

- Email: `demo@globetrotter.com`
- Password: `password123`

## Database Schema Highlights

### Core Tables

```sql
-- Users
CREATE TABLE User (
  id CUID PRIMARY KEY,
  email UNIQUE,
  password HASHED,
  firstName, lastName,
  profilePhoto, language
)

-- Trips
CREATE TABLE Trip (
  id CUID PRIMARY KEY,
  userId FOREIGN KEY,
  name, description, coverImage,
  startDate, endDate,
  budget, currency
)

-- Cities
CREATE TABLE City (
  name UNIQUE,
  country, region,
  costIndex (1-100),
  popularity, latitude, longitude
)

-- Trip Stops (pivot for trips to cities)
CREATE TABLE TripStop (
  tripId FOREIGN KEY,
  cityId FOREIGN KEY,
  arrivalDate, departureDate,
  order (for sequencing)
)

-- Activities & Trip Activities
CREATE TABLE Activity (
  name, description,
  type (sightseeing, food, adventure, culture, shopping, relaxation),
  estimatedCost, duration (minutes),
  rating
)

CREATE TABLE TripActivity (
  tripId, tripStopId, activityId FOREIGN KEYS,
  scheduledDate, startTime, endTime,
  cost, order
)

-- Budget & Sharing
CREATE TABLE BudgetItem (
  tripId, category, amount, date
)

CREATE TABLE SharedTrip (
  tripId, userId,
  shareCode UNIQUE,
  expiresAt, isActive
)
```

## API Response Format

All endpoints follow a consistent JSON response format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

Errors:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* validation errors */ ]
}
```

## Key Features Details

### Authentication Flow
1. User signs up with email, password, first & last name
2. Password is hashed with bcrypt (10 salt rounds)
3. JWT token is generated and stored in localStorage
4. All protected API requests include Authorization header
5. Token automatically refreshed on endpoint access

### Trip Planning Workflow
1. Create trip with name, dates, budget, currency
2. Add cities (stops) with arrival/departure dates
3. System auto-orders cities by arrival date
4. Search and add activities to specific dates
5. System tracks costs and calculates budget remaining
6. Generate shareable link for public viewing

### Budget Tracking
- Expenses grouped by category
- Auto-calculates:
  - Total spent
  - Remaining budget
  - Cost per day
  - Percentage of budget used
- Visual breakdown with pie charts
- Over-budget warnings

### Sharing System
- Generate unique 32-character share codes
- Set expiry dates (default: 30 days)
- Public view hides edit options
- Copy functionality for logged-in users
- Soft delete shared links

## Validation

Input validation includes:
- Email format validation
- Password minimum length (8 characters)
- Date validation and sequencing
- Cost/budget amount validation
- Required field checks
- Type validation for enums (activity types, budget categories)

## Security Features

✅ JWT token-based authentication
✅ Password hashing with bcrypt
✅ Authorization checks on all protected routes
✅ Input validation on all endpoints
✅ Soft delete for data retention
✅ CORS configuration
✅ SQL injection prevention (Prisma)

## Production Deployment

### Environment Variables to Set

```env
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=complex-random-secret-key
PORT=5000
FRONTEND_URL=https://your-domain.com
```

### Deployment Options

1. **Heroku**
   ```bash
   git push heroku main
   ```

2. **AWS EC2 / DigitalOcean**
   - Clone repo
   - Install Node & PostgreSQL
   - Run migrations
   - Use PM2 for process management

3. **Docker**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY . .
   RUN npm install
   CMD ["npm", "start"]
   ```

4. **Vercel + Heroku**
   - Deploy frontend to Vercel
   - Deploy backend to Heroku
   - Configure API_URL environment variable

## Performance Optimizations

- Database indexing on frequently queried columns
- Pagination support for trip lists
- Efficient Prisma queries with proper includes
- CSS minification with Tailwind production mode
- React lazy loading capability
- API response caching ready

## Future Enhancement Opportunities

- [ ] Real-time collaboration on trips
- [ ] Collaborative trip planning with friends
- [ ] Integration with booking platforms (flights, hotels)
- [ ] Mobile app (React Native)
- [ ] Advanced weather integration
- [ ] Restaurant & venue ratings integration
- [ ] Travel insurance quotes
- [ ] Multi-language UI support
- [ ] Dark mode theme
- [ ] Trip templates & recommendations
- [ ] Expense splitting with trip members
- [ ] PDF itinerary export

## Tech Stack Details

### Frontend Dependencies
- **React**: UI framework
- **React Router**: Navigation
- **Axios**: HTTP client
- **Tailwind CSS**: Styling
- **Recharts**: Data visualization
- **Date-fns**: Date manipulation

### Backend Dependencies
- **Express**: Web framework
- **Prisma**: ORM
- **PostgreSQL**: Database
- **JWT**: Authentication
- **Bcrypt**: Password hashing
- **Express-validator**: Input validation

## Testing Scenarios

1. **User Registration**: Sign up with new email
2. **Trip Creation**: Create trip with valid dates
3. **City Addition**: Add multiple cities with proper sequencing
4. **Activity Management**: Add/remove activities
5. **Budget Tracking**: Add expenses and verify calculations
6. **Public Sharing**: Generate link, view publicly, copy trip
7. **Profile Update**: Modify user information
8. **Pagination**: Test trip list pagination

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues and questions, please check the README files in frontend/ and backend/ directories.

---

**Built with ❤️ for travelers worldwide**
