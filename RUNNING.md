# GlobeTrotter - Running Application Commands

## 🚀 Current Status

Both servers are running in the background:
- **Backend**: Terminal ID `c6c18157-d33b-4376-86ca-df9001ee3681`
- **Frontend**: Terminal ID `01269d30-19c0-456a-b5ad-b6328f73f96e`

## 📱 Access Application

Open your browser to: **http://localhost:3000**

## 🔐 Demo Credentials

```
Email:    demo@globetrotter.com
Password: password123
```

## 🎯 Quick Testing Steps

1. **Login**
   - Go to http://localhost:3000
   - Click "Demo Account" or enter credentials above

2. **View Existing Trip**
   - Click "European Summer Adventure"
   - See pre-populated cities: Paris, Venice, Barcelona
   - View activities and budget breakdown

3. **Create New Trip**
   - Click "Plan New Trip"
   - Enter trip name, dates, budget
   - Add cities from search

4. **Manage Itinerary**
   - Add activities to specific dates
   - View day-wise organization
   - Reorder activities

5. **Track Budget**
   - Go to "Budget & Spending"
   - See pie chart breakdown
   - Track expenses by category

6. **Share Trip**
   - Click "Share Trip"
   - Copy link and share publicly
   - Others can view and copy trip

## 🛑 To Stop Servers

In PowerShell terminals where they're running:
```powershell
# Press Ctrl+C in backend terminal
# Press Ctrl+C in frontend terminal
```

## 🔄 To Restart Servers

### Backend
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
cd "c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend"
npm run dev
```

### Frontend
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
$env:BROWSER='none'
cd "c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\frontend"
npm start
```

## 📂 File Locations

- **Backend**: `c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend\`
- **Frontend**: `c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\frontend\`
- **Database**: `c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend\globetrotter.db`
- **API URL**: `http://localhost:5000/api`

## 🔧 Database Management

### View Database with Prisma Studio
```powershell
cd "c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend"
npx prisma studio
```

### Reset Database
```powershell
cd "c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend"
npx prisma migrate reset  # This will delete and recreate database
npm run prisma:seed       # Repopulate with sample data
```

## 📊 API Testing

### Health Check
```powershell
curl http://localhost:5000/health
```

### Login API
```powershell
$body = @{
    email = "demo@globetrotter.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method Post `
  -Body $body `
  -ContentType "application/json"

$response.Content | ConvertFrom-Json
```

## 🧹 Clean Up

If you want to completely reset:

### Delete Database
```powershell
cd "c:\Users\Windows\OneDrive\Desktop\GlobeTrotter\backend"
Remove-Item "globetrotter.db"
Remove-Item "prisma\migrations\*" -Recurse
```

### Reinstall Dependencies
```powershell
# Backend
cd backend
Remove-Item "node_modules" -Recurse
npm install --legacy-peer-deps

# Frontend
cd ../frontend
Remove-Item "node_modules" -Recurse
npm install --legacy-peer-deps
```

## 🎓 Learning Resources

- **API Endpoints**: See `API_TESTING.md` for all 32 endpoints
- **Architecture**: See `ARCHITECTURE.md` for technical details
- **Deployment**: See `DEPLOYMENT.md` for production setup
- **Getting Started**: See `GETTING_STARTED.md` for complete guide

## ✅ Verification Checklist

- ✅ Node.js installed
- ✅ npm dependencies installed (both frontend & backend)
- ✅ SQLite database created with 8 tables
- ✅ Database seeded with sample data
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ Frontend connected to backend API
- ✅ Authentication working with demo account
- ✅ All 13 features implemented
- ✅ Ready for testing and development

## 🚀 You're All Set!

The application is fully functional and ready to explore.

Happy traveling with GlobeTrotter! 🌍✈️

---

Last Updated: January 2, 2026
