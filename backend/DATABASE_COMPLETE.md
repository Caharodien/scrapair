# Scrapair Backend - Complete Database Setup

## Project Structure Overview

### Frontend (React)
```
frontend/
├── src/
│   ├── pages/
│   │   ├── business/
│   │   │   ├── Login.js        (Business login)
│   │   │   └── Signup.js       (Business signup)
│   │   ├── recycler/
│   │   │   ├── Login.js        (Recycler login)
│   │   │   └── Signup.js       (Recycler signup)
│   │   ├── BusinessDashboard.js
│   │   ├── RecyclerDashboard.js
│   │   └── LandingPage.js
│   ├── context/
│   │   └── UserContext.js      (Authentication state)
│   └── services/
│       └── userAuth.js         (API calls with JWT)
```

### Backend (Node.js + Express + Sequelize)
```
backend/
├── src/
│   ├── config/
│   │   ├── database.js         (Sequelize configuration)
│   │   └── userJwt.js          (JWT configuration)
│   ├── models/
│   │   ├── index.js            (Sequelize instance)
│   │   ├── User.js             (User model)
│   │   └── Material.js         (Material model)
│   ├── migrations/
│   │   ├── 20250112000001-create-users-table.js
│   │   └── 20250112000002-create-materials-table.js
│   ├── seeders/
│   │   └── 20250112000001-sample-data.js
│   ├── controllers/
│   │   ├── userAuthController.js
│   │   └── materialController.js
│   ├── services/
│   │   ├── userService.js
│   │   └── materialService.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── materialRoutes.js
│   └── index.js               (Express server entry point)
├── .env                       (Development environment)
├── .env.local                 (Local development)
├── .env.production            (Production environment)
├── .sequelizerc               (Sequelize CLI config)
├── package.json              (Updated with Sequelize deps)
├── DATABASE_SETUP.md         (This file)
└── SQL_SCHEMA.sql            (SQL schema for manual creation)
```

---

## Data Model Design

### Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          USERS                                   │
├─────────────────────────────────────────────────────────────────┤
│ PK  id                  INT                                       │
│     type               ENUM ('business', 'recycler')             │
│ UQ  email              VARCHAR(100)                              │
│     password           VARCHAR(255) [bcrypt hashed]              │
│     businessName       VARCHAR(150) [business users]             │
│     companyName        VARCHAR(150) [recycler users]             │
│     phone              VARCHAR(20)                               │
│     specialization     VARCHAR(200) [recycler users]             │
│     isActive           BOOLEAN [DEFAULT: TRUE]                   │
│     createdAt          TIMESTAMP [AUTO]                          │
│     updatedAt          TIMESTAMP [AUTO]                          │
└─────────────────────────────────────────────────────────────────┘
                           ▲ 1
                           │ (One-to-Many)
                           │
                           │
┌─────────────────────────────────────────────────────────────────┐
│                        MATERIALS                                 │
├─────────────────────────────────────────────────────────────────┤
│ PK  id                      INT                                   │
│ FK  businessUserId          INT ────────────────────────────────→│
│     materialType            VARCHAR(100)                          │
│     quantity                DECIMAL(10,2)                        │
│     unit                    VARCHAR(50) [DEFAULT: 'kg']          │
│     description             TEXT                                 │
│     contactEmail            VARCHAR(100)                         │
│     status                  ENUM('available','reserved','sold')  │
│     isRecommendedForArtists BOOLEAN [DEFAULT: FALSE]             │
│     createdAt               TIMESTAMP [AUTO]                     │
│     updatedAt               TIMESTAMP [AUTO]                     │
└─────────────────────────────────────────────────────────────────┘
```

### Key Features

1. **User Types**
   - **Business**: Posts excess materials (businessName)
   - **Recycler**: Browses and claims materials (companyName, specialization)

2. **Material Status**
   - **available**: Open for claims
   - **reserved**: Someone is interested
   - **sold**: Transaction completed

3. **Artist Recommendations**
   - Materials marked `isRecommendedForArtists = TRUE` are shown to artists
   - Typically: Bronze, Copper, Stainless Steel, etc.

---

## Database Environments

### Local Development (XAMPP/MySQL)
- Database: `scrapair_dev`
- User: `root` (no password by default)
- Host: `localhost:3306`
- Auto-migrations on startup (alter tables safely)

### Production
- Database: `scrapair_prod`
- Secure credentials via environment variables
- No auto-migrations (safer)
- Logging disabled for performance

---

## Installation Steps

### 1. Prerequisites
```bash
# Check Node.js version (should be 14+)
node --version

# Check npm version
npm --version
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Create Databases
```bash
mysql -u root -p

CREATE DATABASE scrapair_dev;
CREATE DATABASE scrapair_prod;
EXIT;
```

### 4. Configure Environment (.env)
```
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev

JWT_SECRET=scrapair_local_secret_key_change_in_production
CORS_ORIGIN=http://localhost:3000
```

### 5. Run Migrations
```bash
npm run db:migrate
```

Tables `users` and `materials` will be created automatically.

### 6. (Optional) Seed Sample Data
```bash
npm run db:seed
```

This creates:
- 2 sample business users
- 2 sample recycler users
- 4 sample material posts

### 7. Start Backend Server
```bash
npm run dev
```

Server runs on `http://localhost:5000`

---

## API Endpoints

### Authentication
```
POST   /api/auth/business/signup
POST   /api/auth/business/login
POST   /api/auth/recycler/signup
POST   /api/auth/recycler/login
```

### Materials
```
POST   /api/materials/         (Create new material)
GET    /api/materials/         (Get all materials)
GET    /api/materials/:id      (Get single material)
GET    /api/materials/recommended (Get artist-recommended materials)
PUT    /api/materials/:id      (Update material)
DELETE /api/materials/:id      (Delete material)
```

---

## Database Management Commands

### Migrations
```bash
# Create new migration
npx sequelize-cli migration:generate --name migration-name

# Run pending migrations
npm run db:migrate

# Undo last migration
npm run db:migrate:undo

# Undo all migrations
npm run db:migrate:undo:all
```

### Seeders
```bash
# Create new seeder
npx sequelize-cli seed:generate --name seeder-name

# Run all seeders
npm run db:seed

# Undo all seeders
npm run db:seed:undo:all
```

---

## Important Notes

⚠️ **Do NOT:**
- Commit `.env` or `.env.production` files with real credentials
- Use same password for all environments
- Run migrations on production manually without testing

✅ **DO:**
- Use `.env.example` as template for new developers
- Version control migration and seeder files
- Test migrations on staging before production
- Keep database backups regularly
- Use strong JWT_SECRET in production

---

## Troubleshooting

### Error: "ER_ACCESS_DENIED_FOR_USER"
```
Check DB_USER and DB_PASSWORD in .env
Verify MySQL is running
```

### Error: "ER_NO_REFERENCED_TABLE"
```
Ensure parent table (users) exists before creating child table (materials)
Run: npm run db:migrate
```

### Error: "Duplicate entry for key"
```
Clear existing data and reseed:
npm run db:migrate:undo:all
npm run db:migrate
npm run db:seed
```

### Sequelize not finding migrations
```
Verify .sequelizerc exists with correct paths
Check migration file names follow: YYYYMMDDHHMMSS-name.js format
```

---

## Next Steps

1. ✅ Update `userService.js` to use Sequelize User model
2. ✅ Update `materialService.js` to use Sequelize Material model
3. ✅ Add error handling for database constraints
4. ✅ Create additional endpoints (update, delete)
5. ✅ Add data validation layer
6. ✅ Set up database connection pooling for production

---

## Testing Database Connection

```javascript
// Add to src/index.js to test connection
const { sequelize } = require('./models');

sequelize.authenticate()
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ Database error:', err));
```

---

**Database Last Updated**: January 12, 2026
**Scrapair Version**: 1.0.0
