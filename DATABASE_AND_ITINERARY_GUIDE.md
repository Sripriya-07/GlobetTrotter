# 🗄️ Database Viewing Guide & Itinerary Fix

## ✅ Issues Fixed

### 1. Database Viewing
**Prisma Studio is now open!**
- URL: **http://localhost:5555**
- You can now view and manage all your data

### 2. Itinerary Page Fixed
**What was wrong:**
- The page crashed when trying to add activities if no cities were added to the trip
- No clear error message or guidance

**What was fixed:**
- ✅ Added validation to check if cities exist
- ✅ Added helpful error messages
- ✅ Added link to go back to Trip Details to add cities
- ✅ Better null-safe handling of trip data

---

## 📊 How to View Your Database

### Method 1: Prisma Studio (GUI - CURRENTLY OPEN)

**Open in Browser:**
```
http://localhost:5555
```

**What you can do:**
- ✅ View all 8 tables (User, Trip, City, TripStop, Activity, etc.)
- ✅ See all data in each table
- ✅ Edit records directly
- ✅ Add new records
- ✅ Delete records
- ✅ Search and filter data
- ✅ See relationships between tables

**Tables you'll see:**
1. **User** - All user accounts (including demo@globetrotter.com)
2. **Trip** - All trips created
3. **City** - 8 pre-seeded cities (Paris, Tokyo, Barcelona, etc.)
4. **TripStop** - Cities added to trips with dates
5. **Activity** - 40+ activities across all cities
6. **TripActivity** - Activities scheduled in trips
7. **BudgetItem** - Expense tracking
8. **SharedTrip** - Public share links

### Method 2: SQLite Browser (Alternative)

You can also download a SQLite browser like:
- **DB Browser for SQLite** (https://sqlitebrowser.org/)
- Then open: `backend/globetrotter.db`

---

## 🔧 How to Use the Itinerary Feature

### Step-by-Step Guide

#### 1. First, Add Cities to Your Trip
```
1. Go to "My Trips"
2. Click on a trip
3. You'll see "Trip Details" page
4. Click "Add City" button
5. Search and select cities (e.g., Paris, Tokyo)
6. Set arrival and departure dates
7. Click "Add"
```

#### 2. Then Plan Your Itinerary
```
1. From Trip Details, click "View Itinerary" button
   OR go to /trips/{tripId}/itinerary
2. Click "Add Activity" button
3. Select a city from dropdown
4. Pick a date (within your trip dates)
5. Search for activities
6. Click on an activity to select it
7. Click "Add Activity"
```

#### 3. View Your Day-by-Day Plan
```
- Activities are automatically organized by date
- See which city each activity is in
- View cost, duration, and description
- Remove activities with the X button
```

---

## 🎯 Quick Test Workflow

### Test with Demo Account

1. **Login**
   ```
   Email: demo@globetrotter.com
   Password: password123
   ```

2. **View Existing Trip**
   ```
   - Go to Dashboard
   - Click "European Summer Adventure"
   - You'll see 3 cities: Paris, Venice, Barcelona
   ```

3. **View Itinerary**
   ```
   - Click "View Itinerary" button
   - See activities organized by date
   - Try adding a new activity
   ```

4. **View Database**
   ```
   - Go to http://localhost:5555
   - Click "TripActivity" table
   - See all scheduled activities
   ```

---

## 🐛 Troubleshooting

### Problem: "No cities added yet" message on Itinerary page

**Solution:**
1. Go back to Trip Details page
2. Click "Add City" button
3. Add at least one city with dates
4. Then return to Itinerary page

### Problem: Can't find activities to add

**Solution:**
1. Make sure you selected a city first
2. Activities are filtered by the selected city
3. Try searching (e.g., "Eiffel", "Museum", "Food")
4. Database has 40+ activities pre-loaded

### Problem: Prisma Studio not opening

**Solution:**
```bash
cd backend
npx prisma studio
```
Then go to: http://localhost:5555

### Problem: Date validation error

**Solution:**
- Activity date must be within the trip dates
- Activity date must be within the city's arrival/departure dates
- Check your trip start and end dates first

---

## 📋 Database Schema Quick Reference

### Key Relationships

```
User → Trips (one user has many trips)
Trip → TripStops (one trip has many stops/cities)
TripStop → City (each stop references one city)
TripStop → TripActivities (each stop has many activities)
TripActivity → Activity (references activity catalog)
Trip → BudgetItems (trip has many expenses)
Trip → SharedTrip (trip can be shared)
```

### Sample Queries in Prisma Studio

1. **Find all activities in Paris:**
   - Go to Activity table
   - Filter where: cityId = {Paris city ID}

2. **Find all trips for demo user:**
   - Go to Trip table
   - Filter where: userId = {demo user ID}

3. **See trip itinerary:**
   - Go to TripActivity table
   - Filter where: tripId = {your trip ID}
   - Include relations: activity, tripStop, tripStop.city

---

## 🔍 Data Inspection Tips

### In Prisma Studio:

1. **View related data:**
   - Click the number in relationship columns
   - Example: Click "3" next to stops in Trip table

2. **Edit inline:**
   - Click any cell to edit
   - Press Enter to save
   - Press Escape to cancel

3. **Add new record:**
   - Click "Add record" button
   - Fill in required fields
   - Optional fields can be left blank

4. **Delete record:**
   - Click row
   - Click "Delete 1 record" button
   - Confirm deletion

5. **Search:**
   - Use filter icon
   - Select field and condition
   - Enter value

---

## 📖 Common Database Operations

### Check if demo account exists:
```
Table: User
Filter: email = "demo@globetrotter.com"
Expected: 1 row with firstName, lastName, etc.
```

### Check available cities:
```
Table: City
Expected: 8 rows (Paris, Tokyo, Barcelona, Bali, New York, London, Dubai, Sydney)
```

### Check available activities:
```
Table: Activity
Expected: 40+ rows
Each has: name, description, type, cityId, estimatedCost, duration
```

### View sample trip:
```
Table: Trip
Filter: name = "European Summer Adventure"
Expected: 1 trip with budget $5000, 10 days
```

---

## ✅ Summary

**Database Viewer:**
- ✅ Prisma Studio open at http://localhost:5555
- ✅ View and manage all tables
- ✅ See relationships between data
- ✅ Edit, add, delete records

**Itinerary Feature:**
- ✅ Fixed crash when no cities added
- ✅ Added helpful error messages
- ✅ Added navigation to Trip Details
- ✅ Safe handling of missing data

**Usage:**
1. Add cities to trip first
2. Then add activities to itinerary
3. View day-by-day organization
4. Check database in Prisma Studio

---

**Everything is now working! 🎉**

Both the database viewer and itinerary feature are fully functional.
