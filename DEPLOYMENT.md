# GlobeTrotter Deployment Guide

## Prerequisites

- PostgreSQL 12+
- Node.js 18+
- npm or yarn
- Git

## Local Development Setup

### 1. Clone and Install

```bash
git clone https://github.com/your-repo/globetrotter.git
cd GlobeTrotter
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/globetrotter"
PORT=5000
NODE_ENV=development
JWT_SECRET=your-dev-secret-key-min-32-chars
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup

```bash
# Create Prisma migrations
npx prisma migrate dev --name init

# Seed sample data
npm run prisma:seed

# Verify connection
npx prisma studio  # Opens DB explorer
```

### 4. Start Backend

```bash
npm run dev
# Server running on http://localhost:5000
```

### 5. Frontend Setup

```bash
cd ../frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
npm start
# App running on http://localhost:3000
```

## Production Deployment (Heroku Example)

### 1. Prepare Backend

```bash
cd backend

# Create Procfile
echo "web: npm start" > Procfile

# Create .env.production
NODE_ENV=production
JWT_SECRET=use-a-strong-random-key
DATABASE_URL=your-heroku-postgres-url
FRONTEND_URL=https://your-frontend-domain.com
```

### 2. Deploy Backend

```bash
heroku create globetrotter-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main

# Run migrations
heroku run npx prisma migrate deploy
heroku run npm run prisma:seed
```

### 3. Deploy Frontend (Vercel)

```bash
cd frontend
npm install -g vercel

vercel --env REACT_APP_API_URL=https://globetrotter-api.herokuapp.com/api
```

## Docker Deployment

### Create Docker Compose File

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: globetrotter
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build:
      context: ./backend
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres:5432/globetrotter
      NODE_ENV: production
      JWT_SECRET: your-secret-key
    ports:
      - "5000:5000"
    depends_on:
      - postgres
    command: npm start

  frontend:
    build:
      context: ./frontend
    environment:
      REACT_APP_API_URL: http://localhost:5000/api
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
```

Run:
```bash
docker-compose up
```

## AWS Deployment (EC2)

### 1. Launch EC2 Instance

```bash
# SSH into instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Update system
sudo yum update -y
sudo yum install nodejs git postgresql -y

# Clone repo
git clone your-repo
cd GlobeTrotter
```

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install
npm run build

# Frontend
cd ../frontend
npm install
npm run build
```

### 3. Configure Environment

```bash
cd ../backend
cat > .env << EOF
DATABASE_URL="postgresql://user:pass@rds-endpoint:5432/globetrotter"
NODE_ENV=production
JWT_SECRET=your-production-secret
PORT=5000
FRONTEND_URL=https://your-domain.com
EOF
```

### 4. Run with PM2

```bash
npm install -g pm2

# Start backend
cd backend
npx prisma migrate deploy
npx prisma db seed
pm2 start npm --name "globetrotter-api" -- start

# Monitor
pm2 logs globetrotter-api
pm2 startup
pm2 save
```

### 5. Setup Nginx as Reverse Proxy

```bash
sudo amazon-linux-extras install nginx1 -y

sudo tee /etc/nginx/conf.d/globetrotter.conf > /dev/null <<EOF
server {
    listen 80;
    server_name your-domain.com;

    # API proxy
    location /api/ {
        proxy_pass http://localhost:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }

    # Frontend
    location / {
        root /home/ec2-user/GlobeTrotter/frontend/build;
        try_files \$uri \$uri/ /index.html;
    }
}
EOF

sudo systemctl start nginx
sudo systemctl enable nginx
```

## Environment Variables Reference

### Backend

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Server
PORT=5000
NODE_ENV=development|production

# JWT
JWT_SECRET=complex-secret-key-min-32-characters
JWT_EXPIRE=7d

# CORS
FRONTEND_URL=http://localhost:3000

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-password
```

### Frontend

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Database Backups

### Create Backup
```bash
pg_dump -U postgres globetrotter > backup.sql
```

### Restore Backup
```bash
createdb -U postgres globetrotter
psql -U postgres globetrotter < backup.sql
```

## Monitoring & Maintenance

### Check Logs
```bash
# Backend logs
pm2 logs globetrotter-api

# Nginx logs
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log
```

### Database Maintenance
```bash
# Analyze query performance
npx prisma studio

# Run migrations
npx prisma migrate deploy

# Check database size
SELECT pg_database.datname, pg_size_pretty(pg_database_size(pg_database.datname)) FROM pg_database;
```

## SSL Certificate (Let's Encrypt)

```bash
sudo amazon-linux-extras install -y certbot-nginx
sudo certbot --nginx -d your-domain.com
sudo systemctl reload nginx
```

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql -h host -U user -d database

# Check environment variables
echo $DATABASE_URL

# Reset database
npx prisma migrate reset
```

### Port Already in Use
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 process-id
```

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance Optimization

1. Enable database query logging for slow queries
2. Add Redis caching for frequently accessed data
3. Use CDN for static assets (frontend)
4. Implement request rate limiting
5. Enable GZIP compression in Nginx
6. Optimize database indexes

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use HTTPS in production
- [ ] Enable CORS only for allowed origins
- [ ] Set secure password requirements
- [ ] Enable database backups
- [ ] Use environment variables for secrets
- [ ] Keep dependencies updated
- [ ] Enable database SSL
- [ ] Configure firewall rules
- [ ] Set up monitoring and alerts

## Scaling Considerations

As traffic grows:
1. Use read replicas for PostgreSQL
2. Implement caching with Redis
3. Use CDN for static content
4. Load balance API servers
5. Implement API rate limiting
6. Archive old trip data
7. Optimize database queries
8. Use horizontal scaling (Kubernetes ready)
