# GlobeTrotter - Complete API Testing Guide

## Postman Collection Format

Import this into Postman to test all endpoints.

### Base URLs
- Development: `http://localhost:5000/api`
- Production: `https://api.globetrotter.app/api`

## Authentication

### 1. Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt.token.here"
  }
}
```

### 2. Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "demo@globetrotter.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "demo@globetrotter.com",
      "firstName": "John",
      "lastName": "Traveler"
    },
    "token": "jwt.token.here"
  }
}
```

### 3. Get Profile
```http
GET /auth/profile
Authorization: Bearer {{token}}
```

### 4. Update Profile
```http
PUT /auth/profile
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "language": "es"
}
```

### 5. Delete Account
```http
DELETE /auth/account
Authorization: Bearer {{token}}
```

## Trip Management

### 6. Create Trip
```http
POST /trips
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "Summer Europe 2024",
  "description": "3-week journey through Europe",
  "startDate": "2024-06-01",
  "endDate": "2024-06-21",
  "budget": 5000,
  "currency": "USD"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Trip created successfully",
  "data": {
    "id": "trip-uuid",
    "userId": "user-uuid",
    "name": "Summer Europe 2024",
    "startDate": "2024-06-01T00:00:00.000Z",
    "endDate": "2024-06-21T00:00:00.000Z",
    "budget": 5000,
    "currency": "USD"
  }
}
```

### 7. Get All Trips
```http
GET /trips?skip=0&take=10
Authorization: Bearer {{token}}
```

### 8. Get Trip Details
```http
GET /trips/{{tripId}}
Authorization: Bearer {{token}}
```

### 9. Update Trip
```http
PUT /trips/{{tripId}}
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "European Summer Adventure",
  "budget": 6000
}
```

### 10. Delete Trip
```http
DELETE /trips/{{tripId}}
Authorization: Bearer {{token}}
```

## Trip Stops (Cities)

### 11. Add City to Trip
```http
POST /trips/{{tripId}}/stops
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "cityId": "paris-uuid",
  "arrivalDate": "2024-06-01",
  "departureDate": "2024-06-08",
  "notes": "Stay in Marais district"
}
```

### 12. Get Trip Stops
```http
GET /trips/{{tripId}}/stops
Authorization: Bearer {{token}}
```

### 13. Update Trip Stop
```http
PUT /trips/{{tripId}}/stops/{{stopId}}
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "arrivalDate": "2024-06-02",
  "departureDate": "2024-06-09",
  "notes": "Updated notes"
}
```

### 14. Remove City from Trip
```http
DELETE /trips/{{tripId}}/stops/{{stopId}}
Authorization: Bearer {{token}}
```

## Activities

### 15. Search Activities
```http
GET /activities/search?query=eiffel&type=sightseeing&cityId={{cityId}}&skip=0&take=20
```

### 16. Add Activity to Trip
```http
POST /trips/{{tripId}}/activities
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "tripStopId": "stop-uuid",
  "activityId": "activity-uuid",
  "scheduledDate": "2024-06-03",
  "startTime": "2024-06-03T10:00:00",
  "endTime": "2024-06-03T12:00:00",
  "cost": 25,
  "notes": "Tickets purchased"
}
```

### 17. Get Itinerary
```http
GET /trips/{{tripId}}/itinerary
Authorization: Bearer {{token}}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "2024-06-01": [
      {
        "id": "activity-uuid",
        "activity": {
          "name": "Eiffel Tower",
          "description": "...",
          "type": "sightseeing",
          "duration": 120,
          "estimatedCost": 25
        },
        "cost": 25,
        "startTime": "2024-06-01T10:00:00.000Z",
        "endTime": "2024-06-01T12:00:00.000Z"
      }
    ],
    "2024-06-02": [...]
  }
}
```

### 18. Remove Activity
```http
DELETE /trips/{{tripId}}/activities/{{activityId}}
Authorization: Bearer {{token}}
```

## Budget Management

### 19. Add Budget Item
```http
POST /trips/{{tripId}}/budget
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "category": "accommodation",
  "description": "Hotel in Paris (7 nights)",
  "amount": 1200,
  "currency": "USD"
}
```

### 20. Get Budget Breakdown
```http
GET /trips/{{tripId}}/budget
Authorization: Bearer {{token}}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "budgetItems": [...],
    "breakdown": {
      "accommodation": 1200,
      "transport": 800,
      "food": 1500,
      "activities": 600,
      "other": 0
    },
    "totalSpent": 4100,
    "budgetLimit": 5000,
    "costPerDay": 328.57,
    "remainingBudget": 900,
    "isOverBudget": false,
    "percentageUsed": 82
  }
}
```

### 21. Delete Budget Item
```http
DELETE /trips/{{tripId}}/budget/{{itemId}}
Authorization: Bearer {{token}}
```

## Cities

### 22. Search Cities
```http
GET /cities/search?query=paris&country=France&minCost=30&maxCost=80&skip=0&take=20
```

### 23. Get Popular Cities
```http
GET /cities/popular?limit=10
```

### 24. Get City Details
```http
GET /cities/{{cityId}}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "city-uuid",
    "name": "Paris",
    "country": "France",
    "region": "Europe",
    "costIndex": 75,
    "popularity": 95,
    "latitude": 48.8566,
    "longitude": 2.3522,
    "activities": [
      {
        "id": "activity-uuid",
        "name": "Eiffel Tower Tour",
        "type": "sightseeing",
        "estimatedCost": 25,
        "duration": 120,
        "rating": 4.8
      }
    ]
  }
}
```

## Sharing

### 25. Create Share Link
```http
POST /shared/trips/{{tripId}}/share
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "expiresInDays": 30
}
```

**Response:**
```json
{
  "success": true,
  "message": "Share link created",
  "data": {
    "shareCode": "SHARE-ABC123XYZ",
    "shareUrl": "http://localhost:3000/shared/SHARE-ABC123XYZ",
    "expiresAt": "2024-07-02T00:00:00.000Z"
  }
}
```

### 26. Get Shared Trip
```http
GET /shared/{{shareCode}}
```

### 27. Copy Shared Trip
```http
POST /shared/{{shareCode}}/copy
Authorization: Bearer {{token}}
```

**Response:**
```json
{
  "success": true,
  "message": "Trip copied successfully",
  "data": {
    "tripId": "new-trip-uuid"
  }
}
```

### 28. Disable Share Link
```http
PUT /shared/trips/{{tripId}}/share/disable
Authorization: Bearer {{token}}
```

## Health Check

### 29. Server Health
```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "message": "GlobeTrotter API is running",
  "timestamp": "2024-06-01T10:30:45.000Z"
}
```

## Testing Workflow

### Complete User Journey

1. **Signup**
   - POST /auth/signup → Get token

2. **Create Trip**
   - POST /trips → Get tripId

3. **Browse Cities**
   - GET /cities/search
   - GET /cities/popular

4. **Add Cities to Trip**
   - POST /trips/{tripId}/stops (for 3 cities)

5. **Search Activities**
   - GET /activities/search?cityId={cityId}

6. **Add Activities**
   - POST /trips/{tripId}/activities (multiple times)

7. **Track Budget**
   - POST /trips/{tripId}/budget (multiple expenses)
   - GET /trips/{tripId}/budget (view breakdown)

8. **View Itinerary**
   - GET /trips/{tripId}/itinerary

9. **Share Trip**
   - POST /shared/trips/{tripId}/share
   - Share the link publicly

10. **Copy Shared Trip** (different user)
    - GET /shared/{shareCode}
    - POST /shared/{shareCode}/copy

## Common Error Scenarios

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided. Please log in."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Unauthorized"
}
```

### 400 Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Trip not found"
}
```

## Performance Testing Tips

- Test pagination with `?skip=0&take=100`
- Bulk add activities and expenses
- Search with various filter combinations
- Load test concurrent requests
- Monitor response times
- Check database query count

## Notes

- Store the JWT token after login/signup
- Include token in Authorization header: `Bearer {{token}}`
- All timestamps are in ISO 8601 format
- Soft deletes are used (deletedAt field)
- Share codes expire after specified days
- Prices are stored as floats with 2 decimal places
