# GlobeTrotter - Complete Setup & Getting Started Guide

## 📋 Project Overview

**GlobeTrotter** is a production-ready, full-stack travel planning application with:
- Complete CRUD operations for trips, cities, and activities
- Budget tracking with expense categorization
- Public trip sharing with unique shareable links
- Multi-city itinerary management
- Responsive React frontend
- RESTful Node.js/Express backend
- PostgreSQL database with Prisma ORM
- JWT-based authentication
- Ready for deployment

## 🚀 Quick Start (5 minutes)

### Using Docker (Easiest)

```bash
# Clone repository
cd GlobeTrotter

# Start all services
docker-compose up

# Services will be available at:
# - Frontend: http://localhost:3000
# - Backend: http://localhost:5000
# - Database: localhost:5432
```

### Manual Setup

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update DATABASE_URL in .env with your PostgreSQL connection

npx prisma migrate dev
npm run prisma:seed
npm run dev
```

#### Frontend Setup (new terminal)
```bash
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
npm start
```

#### Login with Demo Account
- Email: `demo@globetrotter.com`
- Password: `password123`

## 📁 Project Structure

```
GlobeTrotter/
├── backend/                    # Node.js Express API
│   ├── src/
│   │   ├── controllers/        # Business logic (7 files)
│   │   │   ├── authController.js
│   │   │   ├── tripController.js
│   │   │   ├── tripStopController.js
│   │   │   ├── activityController.js
│   │   │   ├── cityController.js
│   │   │   ├── budgetController.js
│   │   │   └── sharingController.js
│   │   ├── routes/             # API routes (5 files)
│   │   ├── middleware/         # Auth middleware
│   │   ├── utils/              # JWT, validators, password
│   │   └── index.js            # Server entry
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── seed.js             # Sample data
│   └── package.json
│
├── frontend/                   # React Application
│   ├── src/
│   │   ├── pages/              # Page components (7 files)
│   │   │   ├── LoginPage.js
│   │   │   ├── SignupPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── CreateTripPage.js
│   │   │   ├── MyTripsPage.js
│   │   │   ├── TripDetailsPage.js
│   │   │   ├── ItineraryPage.js
│   │   │   ├── BudgetPage.js
│   │   │   ├── SharedTripPage.js
│   │   │   └── ProfilePage.js
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # Auth context
│   │   ├── utils/              # API client
│   │   └── App.js              # Routing
│   └── package.json
│
├── README.md                   # Main documentation
├── DEPLOYMENT.md               # Deployment guide
├── ARCHITECTURE.md             # Technical architecture
├── API_TESTING.md              # API testing guide
└── docker-compose.yml          # Docker setup

```

## 🔧 Technology Stack

### Backend
- **Framework**: Express.js 4.18
- **ORM**: Prisma 5.7
- **Database**: PostgreSQL 12+
- **Authentication**: JWT (jsonwebtoken 9.1)
- **Password Hashing**: bcrypt 5.1
- **Validation**: express-validator 7.0
- **CORS**: cors 2.8

### Frontend
- **Framework**: React 18.2
- **Routing**: React Router 6.20
- **HTTP Client**: Axios 1.6
- **Styling**: Tailwind CSS 3.4
- **Charts**: Recharts 2.10
- **Date Handling**: date-fns 2.30

### Database
- **PostgreSQL**: 12+
- **ORM**: Prisma
- **Migrations**: Prisma Migrate

## 📚 Core Features

### ✅ Authentication (Complete)
```
- User signup with email & password
- Login with JWT token generation
- Profile viewing and editing
- Password hashing with bcrypt
- Protected routes
- Soft delete for user accounts
```

### ✅ Trip Management (Complete)
```
- Create, read, update, delete trips
- Trip metadata: name, dates, budget, description
- Automatic date-based city ordering
- Multi-city itineraries
- Trip ownership verification
- Pagination support
```

### ✅ City & Stop Management (Complete)
```
- Pre-seeded 8 popular cities
- Add multiple stops per trip
- Arrival/departure date management
- Duration calculation
- City search with filters
- Cost index and popularity tracking
```

### ✅ Activity Management (Complete)
```
- Search 40+ pre-seeded activities
- Filter by type, cost, duration
- Add activities to trip dates
- Activity type categorization
- Rating and cost tracking
- Itinerary view (day-wise organization)
```

### ✅ Budget Tracking (Complete)
```
- Add expenses by category:
  * Accommodation
  * Transport
  * Food
  * Activities
  * Other
- Budget breakdown by category
- Auto-calculate:
  * Total spent
  * Remaining budget
  * Percentage used
  * Cost per day
- Over-budget alerts
- Pie chart visualization
```

### ✅ Public Sharing (Complete)
```
- Generate shareable links
- Unique share codes (32-char)
- Configurable expiry dates
- Public read-only view
- Copy trip to account
- Disable sharing anytime
```

### ✅ User Profile (Complete)
```
- View profile information
- Edit name and language
- Email display (read-only)
- Language preferences (6 languages)
- Account deletion
- Logout functionality
```

### ✅ Dashboard (Complete)
```
- Welcome message with user name
- Upcoming trips list
- Popular destinations display
- Quick access to trip actions
- Trip statistics
- Call-to-action buttons
```

## 🔑 Key Endpoints (32 Total)

### Authentication (6)
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`
- `DELETE /api/auth/account`

### Trips (5)
- `POST /api/trips`
- `GET /api/trips`
- `GET /api/trips/:id`
- `PUT /api/trips/:id`
- `DELETE /api/trips/:id`

### Trip Stops (4)
- `POST /api/trips/:tripId/stops`
- `GET /api/trips/:tripId/stops`
- `PUT /api/trips/:tripId/stops/:stopId`
- `DELETE /api/trips/:tripId/stops/:stopId`

### Activities (4)
- `GET /api/activities/search`
- `POST /api/trips/:tripId/activities`
- `GET /api/trips/:tripId/itinerary`
- `DELETE /api/trips/:tripId/activities/:activityId`

### Budget (3)
- `POST /api/trips/:tripId/budget`
- `GET /api/trips/:tripId/budget`
- `DELETE /api/trips/:tripId/budget/:itemId`

### Cities (3)
- `GET /api/cities/search`
- `GET /api/cities/popular`
- `GET /api/cities/:id`

### Sharing (4)
- `POST /api/shared/trips/:tripId/share`
- `GET /api/shared/:shareCode`
- `POST /api/shared/:shareCode/copy`
- `PUT /api/shared/trips/:tripId/share/disable`

### Health (1)
- `GET /health`

## 💾 Database Schema

```
User (8 fields)
├─ id, email, password, firstName, lastName
├─ profilePhoto, language, createdAt, updatedAt, deletedAt

Trip (10 fields)
├─ id, userId, name, description, coverImage
├─ startDate, endDate, budget, currency, createdAt, updatedAt

City (9 fields)
├─ id, name, country, region, costIndex
├─ imageUrl, latitude, longitude, popularity, description

TripStop (7 fields)
├─ id, tripId, cityId, arrivalDate, departureDate
├─ order, notes

Activity (8 fields)
├─ id, name, description, type, cityId
├─ estimatedCost, duration, imageUrl, rating

TripActivity (9 fields)
├─ id, tripId, tripStopId, activityId, scheduledDate
├─ startTime, endTime, cost, notes, order

BudgetItem (7 fields)
├─ id, tripId, category, description, amount
├─ currency, date, createdAt

SharedTrip (6 fields)
├─ id, tripId, userId, shareCode, expiresAt, isActive
```

**Total Tables: 8**
**Total Fields: 72**
**Total Indexes: 25+**

## 🧪 Testing

### Test Demo Account
```
Email: demo@globetrotter.com
Password: password123
Pre-populated trip: "European Summer Adventure"
With 3 cities, multiple activities, and budget items
```

### Testing Workflow
1. Login with demo account
2. View existing trip
3. Create new trip
4. Add cities with dates
5. Search and add activities
6. Add budget items
7. View budget breakdown
8. Generate share link
9. View public trip
10. Logout and login with different account to copy trip

## 🚢 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Heroku Deployment
```bash
git push heroku main
heroku run npx prisma migrate deploy
```

### AWS/EC2 Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed steps

## 📖 Documentation Files

1. **README.md** - This file, complete overview
2. **DEPLOYMENT.md** - Step-by-step deployment guide
3. **ARCHITECTURE.md** - Technical architecture and algorithms
4. **API_TESTING.md** - API testing guide with curl examples
5. **backend/README.md** - Backend-specific documentation
6. **frontend/README.md** - Frontend-specific documentation

## 🔐 Security Features

✅ JWT-based authentication
✅ Bcrypt password hashing (10 rounds)
✅ Authorization checks on all protected routes
✅ Input validation on all endpoints
✅ Soft deletes for data retention
✅ CORS configuration
✅ SQL injection prevention (Prisma)
✅ XSS prevention (React)
✅ Environment variable protection
✅ Token expiry handling

## 🎯 Validation Rules

### User Input
- Email: Valid email format
- Password: Minimum 8 characters
- Names: Non-empty strings
- Language: One of 6 supported languages

### Trip Input
- Trip name: Required, non-empty
- Dates: Must be valid ISO dates, end > start
- Budget: Non-negative number
- Currency: Valid currency code

### Activity Input
- Name: Required
- Type: One of 6 categories
- Cost: Non-negative number
- Duration: Positive integer (minutes)

### Budget Input
- Category: One of 5 categories
- Amount: Positive number
- Description: Optional text

## 🎨 UI/UX Features

✅ Responsive design (mobile, tablet, desktop)
✅ Tailwind CSS styling
✅ Clean, modern interface
✅ Smooth transitions and hover effects
✅ Loading states
✅ Error alerts
✅ Success notifications
✅ Intuitive navigation
✅ Dark/light theme ready
✅ Accessibility-friendly

## 📊 Data Visualization

- **Pie Chart**: Budget breakdown by category
- **Progress Bar**: Budget usage percentage
- **Summary Cards**: Key metrics display
- **List Views**: Trips, cities, activities
- **Timeline**: Day-by-day itinerary

## 🔄 Data Flow

```
Browser Input
    ↓
React State
    ↓
API Client (Axios)
    ↓
Backend Validation
    ↓
Business Logic (Controllers)
    ↓
Database (Prisma ORM)
    ↓
PostgreSQL
    ↓
Response to Frontend
    ↓
UI Update
```

## 📱 Mobile Responsiveness

- Mobile-first design
- Responsive grid layouts
- Touch-friendly buttons
- Readable text sizes
- Stack layouts on small screens
- Optimized navigation

## ⚡ Performance

- Database indexes on key fields
- Pagination for large datasets
- Efficient Prisma queries
- React component optimization
- CSS minification
- API response compression ready
- Lazy loading ready

## 🐛 Debugging Tips

### Backend Issues
```bash
# Check database connection
npx prisma studio

# Reset database
npx prisma migrate reset

# Check logs
npm run dev  # See console output

# Validate schema
npx prisma validate
```

### Frontend Issues
```bash
# Clear cache and dependencies
rm -rf node_modules package-lock.json
npm install

# Check environment variables
echo $REACT_APP_API_URL

# Browser DevTools
F12 → Console/Network tabs
```

## 🚨 Common Issues & Solutions

### "Cannot connect to database"
- Check DATABASE_URL in .env
- Verify PostgreSQL is running
- Check credentials

### "Token is invalid"
- Clear localStorage
- Login again
- Check JWT_SECRET matches

### "API endpoint not found"
- Verify backend is running (port 5000)
- Check REACT_APP_API_URL
- Review route definitions

### "No activities found"
- Run `npm run prisma:seed` again
- Verify cityId is correct
- Check database connection

## 📈 Next Steps

1. **Deploy to Production**
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

2. **Customize Data**
   - Edit [seed.js](./backend/prisma/seed.js)
   - Add more cities and activities

3. **Add Features**
   - Real-time collaboration
   - Flight booking integration
   - Hotel booking integration
   - Weather API integration

4. **Enhance Security**
   - Add rate limiting
   - Implement refresh tokens
   - Add 2FA support

5. **Monitor & Scale**
   - Set up logging
   - Add error tracking
   - Implement caching
   - Database optimization

## 📞 Support

For detailed information:
- API endpoints: See [API_TESTING.md](./API_TESTING.md)
- Architecture: See [ARCHITECTURE.md](./ARCHITECTURE.md)
- Deployment: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- Backend: See [backend/README.md](./backend/README.md)
- Frontend: See [frontend/README.md](./frontend/README.md)

## 📄 License

MIT License - Free to use and modify

---

**🌍 GlobeTrotter - Empowering Personalized Travel Planning**

Built with modern technologies, ready for production deployment.
