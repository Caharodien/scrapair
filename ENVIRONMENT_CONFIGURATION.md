# Environment Configuration Guide

## Overview
All environments (local and production) are now synchronized across both backends and both frontends using consistent `.env`, `.env.local`, and `.env.production` files.

---

## Backend Environment Structure

### Main Backend (Port 5000)

**Development/Local** - `.env.local`
```ini
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev
CORS_ORIGIN=http://localhost:3000
JWT_SECRET=scrapair_local_secret_key_change_in_production
JWT_EXPIRATION=7d
```

**Production** - `.env.production`
```ini
NODE_ENV=production
PORT=5000
DB_HOST=your_production_host
DB_PORT=3306
DB_USER=your_production_user
DB_PASSWORD=your_production_password
DB_NAME=scrapair_prod
CORS_ORIGIN=https://yourdomain.com
JWT_SECRET=your_strong_production_secret_key_here
JWT_EXPIRATION=7d
```

---

### Admin Backend (Port 5002)

**Development/Local** - `.env.local`
```ini
NODE_ENV=development
PORT=5002
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev         ← SAME DATABASE as Main Backend
CORS_ORIGIN=http://localhost:3001
JWT_SECRET=scrapair_admin_local_secret_key_change_in_production
JWT_EXPIRATION=24h
LOG_LEVEL=debug
ADMIN_USERNAME=admin11
ADMIN_PASSWORD=asdqwe123
ADMIN_EMAIL=admin@scrapair.com
```

**Production** - `.env.production`
```ini
NODE_ENV=production
PORT=5002
DB_HOST=your_production_host
DB_PORT=3306
DB_USER=your_production_user
DB_PASSWORD=your_production_password
DB_NAME=scrapair_prod         ← SAME DATABASE as Main Backend
CORS_ORIGIN=https://yourdomain.com
JWT_SECRET=your_strong_production_admin_secret_key_here
JWT_EXPIRATION=24h
LOG_LEVEL=warn
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_strong_password_immediately
ADMIN_EMAIL=admin@scrapair.com
```

---

## Frontend Environment Structure

### Main Frontend (Port 3000)

**Development/Local** - `.env.local`
```ini
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
REACT_APP_VERSION=1.0.0
```

**Production** - `.env.production`
```ini
REACT_APP_API_URL=https://api.scrapair.com/api
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
```

---

### Admin Frontend (Port 3001)

**Development/Local** - `.env.local`
```ini
REACT_APP_API_URL=http://localhost:5002/api
REACT_APP_ENVIRONMENT=development
REACT_APP_VERSION=1.0.0
```

**Production** - `.env.production`
```ini
REACT_APP_API_URL=https://admin-api.scrapair.com/api
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
```

---

## How to Use Each Environment

### Local Development
```bash
# Backend uses .env.local automatically
cd backend
npm run dev                # Uses NODE_ENV=development from .env.local

# Admin Backend uses .env.local automatically
cd admin/backend
npm run dev                # Uses NODE_ENV=development from .env.local

# Frontend uses .env.local automatically
cd frontend
npm start                  # Uses .env.local variables

# Admin Frontend uses .env.local automatically
cd admin/frontend
npm start                  # Uses .env.local variables
```

### Production Deployment
```bash
# Backend uses .env.production
cd backend
npm start                  # Uses NODE_ENV=production from .env.production

# Admin Backend uses .env.production
cd admin/backend
npm start                  # Uses NODE_ENV=production from .env.production

# Frontend uses .env.production
cd frontend
npm run build              # Uses .env.production variables

# Admin Frontend uses .env.production
cd admin/frontend
npm run build              # Uses .env.production variables
```

---

## Critical Database Configuration

### Local Development (Both Backends)
- **Database Name**: `scrapair_dev`
- **Host**: localhost
- **Port**: 3306
- **User**: root
- **Password**: (empty)
- ✅ **BOTH backends use the SAME database**

### Production (Both Backends)
- **Database Name**: `scrapair_prod`
- **Host**: your_production_host (shared MySQL server)
- **Port**: 3306
- **User**: your_production_user
- **Password**: your_production_password
- ✅ **BOTH backends use the SAME database**

---

## File Locations Summary

```
Scrapair/
├── backend/
│   ├── .env                    (Default, same as .env.local)
│   ├── .env.local              ← Use for local development
│   └── .env.production         ← Use for production deployment
│
├── admin/
│   └── backend/
│       ├── .env                (Default, same as .env.local)
│       ├── .env.local          ← Use for local development
│       └── .env.production     ← Use for production deployment
│
├── frontend/
│   ├── .env                    (Default, same as .env.local)
│   ├── .env.local              ← Use for local development
│   └── .env.production         ← Use for production deployment
│
└── admin/
    └── frontend/
        ├── .env                (Default, same as .env.local)
        ├── .env.local          ← Use for local development
        └── .env.production     ← Use for production deployment
```

---

## Environment Variables Used

### Backend Variables
| Variable | Purpose | Local | Production |
|----------|---------|-------|------------|
| NODE_ENV | Environment type | development | production |
| PORT | Server port | 5000 (main), 5002 (admin) | 5000 (main), 5002 (admin) |
| DB_HOST | Database host | localhost | your_host |
| DB_PORT | Database port | 3306 | 3306 |
| DB_USER | Database user | root | prod_user |
| DB_PASSWORD | Database password | (empty) | (secure) |
| DB_NAME | Database name | scrapair_dev | scrapair_prod |
| CORS_ORIGIN | CORS allowed origin | http://localhost:3000 | https://yourdomain.com |
| JWT_SECRET | JWT signing key | scrapair_local_secret | your_strong_prod_secret |
| JWT_EXPIRATION | Token expiration | 7d (users), 24h (admin) | 7d (users), 24h (admin) |
| LOG_LEVEL | Logging level | debug (admin), info (main) | warn |

### Frontend Variables
| Variable | Purpose | Local | Production |
|----------|---------|-------|------------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000/api | https://api.scrapair.com/api |
| REACT_APP_ENVIRONMENT | Environment type | development | production |
| REACT_APP_VERSION | App version | 1.0.0 | 1.0.0 |

---

## Setup Checklist

### Before Running Locally
- [ ] Copy `.env.local` values to your local MySQL/MariaDB setup
- [ ] Create `scrapair_dev` database
- [ ] Verify MySQL is running on localhost:3306
- [ ] All backends use same `scrapair_dev` database
- [ ] All frontends point to localhost backends

### Before Deploying to Production
- [ ] Update all `.env.production` files with actual production values
- [ ] Create `scrapair_prod` database on production server
- [ ] Update `CORS_ORIGIN` to production domain
- [ ] Update `JWT_SECRET` to strong random values
- [ ] Change default admin password
- [ ] Test all connections to production database

---

## Quick Reference Commands

```bash
# View current environment
echo $NODE_ENV

# Test backend connectivity
curl http://localhost:5000/api/health
curl http://localhost:5002/api/health

# Test frontend (should see API responses)
curl http://localhost:5000/api/materials
curl http://localhost:5002/api/materials

# Database connection test
mysql -u root scrapair_dev
mysql -u root scrapair_prod

# Show all tables (local)
USE scrapair_dev;
SHOW TABLES;

# Show all tables (production)
USE scrapair_prod;
SHOW TABLES;
```

---

## IMPORTANT: Production Setup Steps

1. **Database Setup**
   ```sql
   CREATE DATABASE scrapair_prod;
   CREATE USER 'prod_user'@'localhost' IDENTIFIED BY 'strong_password';
   GRANT ALL PRIVILEGES ON scrapair_prod.* TO 'prod_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Update All `.env.production` Files**
   - Backend: Update DB_HOST, DB_USER, DB_PASSWORD, JWT_SECRET, CORS_ORIGIN
   - Admin Backend: Same as above
   - Frontend: Update REACT_APP_API_URL to production domain
   - Admin Frontend: Update REACT_APP_API_URL to production domain

3. **Run Migrations on Production**
   ```bash
   cd backend
   NODE_ENV=production npm run db:migrate
   
   cd admin/backend
   NODE_ENV=production npm run db:migrate
   ```

4. **Deploy with Production Environment**
   ```bash
   npm install
   npm start              # Uses NODE_ENV=production
   ```

---

## Troubleshooting

**Issue**: Backend can't connect to database
**Solution**: Check DB_HOST, DB_USER, DB_PASSWORD, DB_NAME in appropriate .env file

**Issue**: Frontend can't reach backend API
**Solution**: Verify REACT_APP_API_URL matches backend port in appropriate .env file

**Issue**: CORS errors
**Solution**: Check CORS_ORIGIN matches frontend URL in appropriate .env file

**Issue**: JWT authentication fails
**Solution**: Ensure JWT_SECRET is consistent between backend and client tokens

---

## Version History
- **v1.0.0** (January 12, 2026): Complete environment setup for all 4 applications (2 backends + 2 frontends) with synchronized local and production configurations

---

**Status**: ✅ All environments synchronized between local and production
