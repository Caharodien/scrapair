# Scrapair - Complete Database Integration Guide

## System Architecture

Both the Main Backend and Admin Backend now share the same database:

```
┌─────────────────────────────────────────────────────────────────┐
│                   FRONTEND (React)                               │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │ Landing Page │  │ Business Auth    │  │ Recycler Auth    │  │
│  └──────────────┘  └──────────────────┘  └──────────────────┘  │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │ Business     │  │ Recycler         │  │ Admin Login      │  │
│  │ Dashboard    │  │ Dashboard        │  │ (Separate App)   │  │
│  └──────────────┘  └──────────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
          │                    │                      │
          └──────────┬─────────┴──────────┬───────────┘
                     │                    │
         ┌───────────▼──────┐    ┌────────▼────────┐
         │   MAIN BACKEND   │    │ ADMIN BACKEND   │
         │  Port: 5000      │    │ Port: 5002      │
         │  JWT Auth        │    │ JWT Auth        │
         │  (Express)       │    │ (Express)       │
         └───────────┬──────┘    └────────┬────────┘
                     │                    │
                     └──────────┬─────────┘
                                │
              ┌─────────────────▼─────────────────┐
              │   SINGLE SHARED DATABASE          │
              │     (MySQL/MariaDB)               │
              │  scrapair_dev / scrapair_prod    │
              │                                   │
              │  ┌──────────┐ ┌────────────────┐ │
              │  │ users    │ │ materials      │ │
              │  └──────────┘ └────────────────┘ │
              │  ┌──────────────────────────────┐ │
              │  │ admin_users                  │ │
              │  └──────────────────────────────┘ │
              └─────────────────────────────────────┘
```

---

## Database Tables

### Shared Tables (Both Backends Access)

#### users
```
id (PK)
type (ENUM: business/recycler)
email (UNIQUE)
password (bcrypt hashed)
businessName (business users)
companyName (recycler users)
phone
specialization (recycler users)
isActive
createdAt, updatedAt
```
**Created by**: Main Backend  
**Accessed by**: Main Backend, Admin Backend

#### materials
```
id (PK)
businessUserId (FK → users.id)
materialType
quantity, unit
description
contactEmail
status (ENUM: available/reserved/sold)
isRecommendedForArtists
createdAt, updatedAt
```
**Created by**: Main Backend  
**Accessed by**: Main Backend, Admin Backend

### Admin-Only Table

#### admin_users
```
id (PK)
username (UNIQUE)
password (bcrypt hashed)
email (UNIQUE, optional)
role (ENUM: super_admin/admin)
isActive
lastLogin
createdAt, updatedAt
```
**Created by**: Admin Backend  
**Accessed by**: Admin Backend only

---

## Setup Instructions

### Prerequisites
- Node.js 14+
- MySQL/MariaDB (XAMPP or standalone)
- npm

### Step 1: Create Databases (Run Once)

```bash
mysql -u root -p

CREATE DATABASE scrapair_dev;
CREATE DATABASE scrapair_prod;

EXIT;
```

### Step 2: Setup Main Backend

```bash
cd backend
npm install
npm run db:migrate
npm run db:seed          # Optional: load sample data
npm run dev
```

Runs on: `http://localhost:5000`

### Step 3: Setup Admin Backend

```bash
cd admin/backend
npm install
npm run db:migrate
npm run dev
```

Runs on: `http://localhost:5002`

### Step 4: Setup Frontend

```bash
cd frontend
npm install
npm start
```

Runs on: `http://localhost:3000`

---

## Environment Configuration

### Main Backend (.env)
```
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev

JWT_SECRET=main_backend_secret
CORS_ORIGIN=http://localhost:3000
```

### Admin Backend (.env)
```
NODE_ENV=development
PORT=5002

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev

JWT_SECRET=admin_backend_secret
CORS_ORIGIN=http://localhost:3001
```

**Important**: Both point to the SAME database (`scrapair_dev`)

---

## Data Flow

### User Registration (Business Owner)
```
Frontend (Business Signup)
    ↓
POST /api/auth/business/signup
    ↓
Main Backend
    ↓
INSERT INTO users (type='business', ...)
    ↓
Database (scrapair_dev)
    ↓
Return JWT token to Frontend
```

### Material Posting (Business Owner)
```
Frontend (Business Dashboard)
    ↓
POST /api/materials/
    ↓
Main Backend
    ↓
INSERT INTO materials (businessUserId, ...)
    ↓
Database (scrapair_dev)
```

### Admin Material Management
```
Admin Frontend
    ↓
GET /api/materials (via Admin Backend)
    ↓
Admin Backend
    ↓
SELECT * FROM materials
    ↓
Database (scrapair_dev)
    ↓
Display materials in admin dashboard
```

---

## API Endpoints

### Main Backend (Port 5000)

**Authentication**
- POST `/api/auth/business/signup`
- POST `/api/auth/business/login`
- POST `/api/auth/recycler/signup`
- POST `/api/auth/recycler/login`

**Materials**
- GET `/api/materials`
- POST `/api/materials`
- GET `/api/materials/recommended`

### Admin Backend (Port 5002)

**Authentication**
- POST `/api/admin/login`

**Material Management**
- GET `/api/materials`
- POST `/api/materials`
- PUT `/api/materials/:id`
- DELETE `/api/materials/:id`

---

## Database Commands

### Main Backend
```bash
cd backend

# Migrations
npm run db:migrate           # Create tables
npm run db:migrate:undo      # Undo last migration
npm run db:migrate:undo:all  # Undo all

# Seeders
npm run db:seed             # Load sample data
npm run db:seed:undo:all    # Remove sample data
```

### Admin Backend
```bash
cd admin/backend

# Migrations
npm run db:migrate          # Create admin_users table
npm run db:migrate:undo     # Undo last migration
```

---

## Default Admin Credentials

**Username**: admin11  
**Password**: asdqwe123

⚠️ Change these in production!

---

## Production Deployment

### Environment Variables (Production)

**.env.production** (Main Backend)
```
NODE_ENV=production
PORT=5000
DB_HOST=prod-database-host
DB_PORT=3306
DB_USER=prod_user
DB_PASSWORD=strong_password
DB_NAME=scrapair_prod
JWT_SECRET=strong_production_secret
CORS_ORIGIN=https://yourdomain.com
```

**.env.production** (Admin Backend)
```
NODE_ENV=production
PORT=5002
DB_HOST=prod-database-host
DB_PORT=3306
DB_USER=prod_user
DB_PASSWORD=strong_password
DB_NAME=scrapair_prod
JWT_SECRET=strong_admin_secret
CORS_ORIGIN=https://admin.yourdomain.com
```

### Database Backup (Production)

```bash
# Backup
mysqldump -u prod_user -p scrapair_prod > backup_$(date +%Y%m%d).sql

# Restore
mysql -u prod_user -p scrapair_prod < backup_20250112.sql
```

---

## File Structure

```
backend/
├── src/
│   ├── config/database.js          ✅ Created
│   ├── models/
│   │   ├── index.js                ✅ Created
│   │   ├── User.js                 ✅ Created
│   │   └── Material.js             ✅ Created
│   ├── migrations/                 ✅ Created
│   ├── seeders/                    ✅ Created
│   └── ... (existing files)
├── .env                            ✅ Updated
├── .sequelizerc                    ✅ Created
├── package.json                    ✅ Updated
└── DATABASE_*.md                   ✅ Created

admin/backend/
├── src/
│   ├── config/database.js          ✅ Created
│   ├── models/
│   │   ├── index.js                ✅ Created
│   │   ├── User.js                 ✅ Created
│   │   ├── Material.js             ✅ Created
│   │   └── AdminUser.js            ✅ Created
│   ├── migrations/                 ✅ Created
│   └── ... (existing files)
├── .env                            ✅ Updated
├── .sequelizerc                    ✅ Created
├── package.json                    ✅ Updated
└── DATABASE_SETUP.md               ✅ Created

frontend/
└── ... (no changes needed)
```

---

## Troubleshooting

### Both backends won't connect to database
- **Check**: MySQL is running
- **Check**: DB_HOST, DB_USER, DB_PASSWORD in .env files
- **Fix**: `mysql -u root -p` and verify credentials

### Admin migrations fail
- **Check**: Run main backend migrations first
- **Check**: users and materials tables exist
- **Fix**: `npm run db:migrate` in main backend first

### Port conflicts
- **Check**: Ports 5000, 5002, 3000, 3001 are available
- **Fix**: Change PORT in .env files if conflicts exist

### Foreign key constraint errors
- **Check**: Parent table (users) exists before child (materials)
- **Fix**: Run migrations in order

---

## Quick Reference

| Component | Port | Database | Purpose |
|-----------|------|----------|---------|
| Frontend | 3000 | - | User UI |
| Main Backend | 5000 | scrapair_dev | User auth, materials |
| Admin Backend | 5002 | scrapair_dev | Admin management |
| MySQL | 3306 | - | Database server |

---

## Security Checklist

✅ Database users created  
✅ Passwords hashed with bcryptjs  
✅ JWT tokens configured  
✅ CORS restricted to frontend origins  
✅ Environment variables for sensitive data  
✅ Foreign keys with CASCADE delete  
⚠️ TODO: Change default admin credentials in production  
⚠️ TODO: Add rate limiting to auth endpoints  
⚠️ TODO: Implement audit logging  

---

**Last Updated**: January 12, 2026  
**Status**: ✅ Ready for Development & Testing
