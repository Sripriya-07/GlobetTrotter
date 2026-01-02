# API Architecture Documentation

## Request/Response Flow

```
User Browser
    ↓
  React App (Frontend)
    ↓
  API Client (Axios)
    ↓ [HTTP/HTTPS]
    ↓
  Express Router
    ↓
  Auth Middleware (JWT verification)
    ↓
  Validators
    ↓
  Controllers (Business Logic)
    ↓
  Prisma ORM
    ↓
  PostgreSQL Database
```

## Authentication Flow

```
1. User enters credentials
        ↓
2. POST /api/auth/login
        ↓
3. Backend validates password (bcrypt)
        ↓
4. Generate JWT token
        ↓
5. Return token to frontend
        ↓
6. Frontend stores token in localStorage
        ↓
7. All subsequent requests include token in Authorization header
```

## Data Models Relationships

```
User (1) ──→ (M) Trip
User (1) ──→ (M) SharedTrip

Trip (1) ──→ (M) TripStop
Trip (1) ──→ (M) TripActivity
Trip (1) ──→ (M) BudgetItem
Trip (1) ──→ (M) SharedTrip

City (1) ──→ (M) TripStop
City (1) ──→ (M) Activity

TripStop (1) ──→ (M) TripActivity

Activity (1) ──→ (M) TripActivity
```

## Key Algorithms

### Budget Calculation
```javascript
function calculateBudget(trip) {
  // Group expenses by category
  const breakdown = groupBy(trip.budgetItems, 'category');
  
  // Sum by category
  const categoryTotals = map(breakdown, sum);
  
  // Calculate totals
  const totalSpent = sum(categoryTotals);
  const remaining = trip.budget - totalSpent;
  const percentageUsed = (totalSpent / trip.budget) * 100;
  
  // Calculate cost per day
  const days = (trip.endDate - trip.startDate) / DAY_MS;
  const costPerDay = totalSpent / days;
  
  return { breakdown, totalSpent, remaining, percentageUsed, costPerDay };
}
```

### Itinerary Organization
```javascript
function organizeItinerary(activities) {
  // Group activities by date
  const byDate = groupBy(activities, (a) => 
    a.scheduledDate.toISOString().split('T')[0]
  );
  
  // Sort within each date by time
  const organized = mapValues(byDate, (dayActivities) =>
    sortBy(dayActivities, 'startTime')
  );
  
  return organized; // { "2024-06-01": [...], "2024-06-02": [...] }
}
```

### Share Code Generation
```javascript
function generateShareCode() {
  // Generate 12 random bytes and convert to hex
  const randomBytes = crypto.randomBytes(12);
  const hex = randomBytes.toString('hex').toUpperCase();
  
  // Format as SHARE-XXXXXXXXXXXXXXXXXXXXXXXX
  return `SHARE-${hex}`;
}
```

## API Endpoints Summary

### Authentication (6 endpoints)
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `DELETE /api/auth/account` - Delete account

### Trips (5 endpoints)
- `POST /api/trips` - Create trip
- `GET /api/trips` - List trips (paginated)
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Trip Stops (4 endpoints)
- `POST /api/trips/:tripId/stops` - Add city
- `GET /api/trips/:tripId/stops` - Get cities
- `PUT /api/trips/:tripId/stops/:stopId` - Update stop
- `DELETE /api/trips/:tripId/stops/:stopId` - Remove city

### Activities (4 endpoints)
- `GET /api/activities/search` - Search activities
- `POST /api/trips/:tripId/activities` - Add activity
- `GET /api/trips/:tripId/itinerary` - Get itinerary
- `DELETE /api/trips/:tripId/activities/:activityId` - Remove activity

### Budget (3 endpoints)
- `POST /api/trips/:tripId/budget` - Add expense
- `GET /api/trips/:tripId/budget` - Get breakdown
- `DELETE /api/trips/:tripId/budget/:itemId` - Delete expense

### Cities (3 endpoints)
- `GET /api/cities/search` - Search cities
- `GET /api/cities/popular` - Popular destinations
- `GET /api/cities/:id` - City details

### Sharing (4 endpoints)
- `POST /api/shared/trips/:tripId/share` - Create link
- `GET /api/shared/:shareCode` - View public trip
- `POST /api/shared/:shareCode/copy` - Copy trip
- `PUT /api/shared/trips/:tripId/share/disable` - Disable link

**Total: 32 API Endpoints**

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Human-readable error message",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

Common HTTP Status Codes:
- 200 OK - Success
- 201 Created - Resource created
- 400 Bad Request - Validation error
- 401 Unauthorized - Not authenticated
- 403 Forbidden - Not authorized
- 404 Not Found - Resource not found
- 500 Internal Server Error - Server error

## Performance Considerations

### Database Indexes
- User.email (unique)
- Trip.userId
- TripStop.tripId
- Activity.cityId
- TripActivity.tripId, tripStopId, activityId
- BudgetItem.tripId
- SharedTrip.tripId, shareCode

### Query Optimization
- Use Prisma includes to avoid N+1 queries
- Implement pagination for large result sets
- Cache popular cities and activities
- Use database views for complex aggregations

### Frontend Optimization
- Lazy load pages with React.lazy()
- Code splitting by route
- Optimize images with srcset
- Cache API responses with React Query (future enhancement)
- Debounce search queries

## Security Best Practices

1. **Authentication**
   - JWT tokens with expiration
   - Secure password hashing (bcrypt)
   - Token validation on every request

2. **Authorization**
   - Verify user ownership before modifying resources
   - Soft deletes for data retention
   - Role-based access control (future)

3. **Input Validation**
   - Server-side validation on all inputs
   - XSS prevention with React
   - SQL injection prevention (Prisma ORM)
   - CORS configuration

4. **Data Protection**
   - HTTPS in production
   - Secure environment variables
   - Database SSL connections
   - Regular backups

## Testing Strategy

### Unit Tests
- Validator functions
- Algorithm functions (budget, itinerary)
- Utility functions (JWT, password)

### Integration Tests
- API endpoints
- Database operations
- Auth flow

### E2E Tests
- User registration and login
- Trip creation and management
- Activity addition
- Budget tracking
- Public sharing

## Monitoring & Logging

### Backend Logs
- API request/response logging
- Database query logging
- Error stack traces
- Performance metrics

### Frontend Monitoring
- Error boundaries
- API error tracking
- User action analytics
- Performance monitoring

## Caching Strategy

### Frontend
- LocalStorage for user session
- React state for current trip
- Browser cache for static assets

### Backend
- Session caching with Redis (future)
- Query result caching
- Popular cities cache

## Rate Limiting (Future Enhancement)

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```
