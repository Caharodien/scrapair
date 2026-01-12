# Scrapair Backend - Database Setup Guide

## Overview
This backend uses **Sequelize ORM** with **MySQL/MariaDB** for data persistence. The setup supports both local development and production environments.

## Database Structure

### Two Main Tables

#### 1. **USERS Table**
Stores user accounts (Business Owners and Recyclers)

```
Columns:
- id (PRIMARY KEY, AUTO_INCREMENT)
- type (ENUM: 'business' or 'recycler')
- email (UNIQUE)
- password (bcrypt hashed)
- businessName (for business users)
- companyName (for recycler users)
- phone
- specialization (for recycler users)
- isActive (boolean)
- createdAt, updatedAt
```

#### 2. **MATERIALS Table**
Stores material posts by business owners

```
Columns:
- id (PRIMARY KEY, AUTO_INCREMENT)
- businessUserId (FOREIGN KEY → users.id)
- materialType (Bronze, Copper, etc.)
- quantity (decimal)
- unit (kg, lbs, pieces, etc.)
- description
- contactEmail
- status (ENUM: 'available', 'reserved', 'sold')
- isRecommendedForArtists (boolean)
- createdAt, updatedAt
```

### Relationships
- **One-to-Many**: One User has Many Materials
- **Foreign Key**: materials.businessUserId → users.id (CASCADE DELETE)

---

## Installation & Setup

### Prerequisites
- Node.js 14+
- MariaDB or MySQL (installed via XAMPP or standalone)
- npm or yarn

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- `sequelize` - ORM
- `sequelize-cli` - CLI for migrations
- `mysql2` - MySQL driver
- `bcryptjs` - Password hashing
- And other dependencies

### Step 2: Database Setup

#### Option A: Using XAMPP (Recommended for local development)

1. Start XAMPP and enable MySQL/MariaDB
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Create databases:
   ```sql
   CREATE DATABASE scrapair_dev;
   CREATE DATABASE scrapair_prod;
   ```

#### Option B: Using MySQL CLI

```bash
mysql -u root -p

CREATE DATABASE scrapair_dev;
CREATE DATABASE scrapair_prod;
EXIT;
```

### Step 3: Environment Configuration

#### Local Development (.env or .env.local)

```
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=scrapair_dev

JWT_SECRET=scrapair_local_secret_key_change_in_production
JWT_EXPIRATION=7d

CORS_ORIGIN=http://localhost:3000
```

#### Production (.env.production)

```
NODE_ENV=production
PORT=5000

DB_HOST=your_production_host
DB_PORT=3306
DB_USER=your_production_user
DB_PASSWORD=your_production_password
DB_NAME=scrapair_prod

JWT_SECRET=your_strong_production_secret_key_here
JWT_EXPIRATION=7d

CORS_ORIGIN=https://yourdomain.com
```

### Step 4: Run Migrations

```bash
# Run pending migrations
npm run db:migrate

# Undo last migration (if needed)
npm run db:migrate:undo

# Undo all migrations (if needed)
npm run db:migrate:undo:all
```

### Step 5: Start the Server

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

---

## Database Models & Features

### User Model
- **Password Hashing**: Passwords are automatically hashed using bcryptjs before saving
- **Password Verification**: Method `verifyPassword()` to compare passwords
- **Validation**: Email format and phone validation
- **Associations**: One-to-Many with Materials

### Material Model
- **Foreign Key**: References businessUserId from users table
- **Cascading Delete**: When a user is deleted, all their materials are deleted
- **Status Management**: Available, Reserved, or Sold
- **Artist Recommendations**: Materials can be marked as recommended for artists
- **Indexed Fields**: For fast queries on frequently searched columns

---

## Key Database Features

### 1. **Indexes**
- `users`: email, type, createdAt
- `materials`: businessUserId, materialType, status, isRecommendedForArtists, createdAt

### 2. **Constraints**
- UNIQUE: email in users table
- FOREIGN KEY: businessUserId in materials → users.id (CASCADE)

### 3. **Timestamps**
- `createdAt`: Automatically set when record is created
- `updatedAt`: Automatically updated on every modification

### 4. **Data Types**
- Email: VARCHAR(100)
- Passwords: VARCHAR(255) - bcrypt hashes
- Decimal quantities: DECIMAL(10, 2)
- Material type: VARCHAR(100)
- Unit: VARCHAR(50) with default 'kg'

---

## Common SQL Queries

### Get All Available Materials
```sql
SELECT * FROM materials 
WHERE status = 'available' 
ORDER BY createdAt DESC;
```

### Get Materials Recommended for Artists
```sql
SELECT * FROM materials 
WHERE isRecommendedForArtists = TRUE 
AND status = 'available';
```

### Get All Materials from a Business
```sql
SELECT m.* FROM materials m
JOIN users u ON m.businessUserId = u.id
WHERE u.email = 'business@example.com'
AND m.status = 'available';
```

### Count Materials by Status
```sql
SELECT status, COUNT(*) as count 
FROM materials 
GROUP BY status;
```

---

## Sequelize vs Raw SQL

We're using **Sequelize ORM**, which means:

### Using Sequelize (Recommended in code)
```javascript
const materials = await Material.findAll({
  where: { status: 'available' },
  include: [{ model: User, as: 'business' }],
  order: [['createdAt', 'DESC']]
});
```

### Raw SQL (If needed)
```javascript
const materials = await sequelize.query(
  'SELECT * FROM materials WHERE status = ? ORDER BY createdAt DESC',
  {
    replacements: ['available'],
    type: sequelize.QueryTypes.SELECT
  }
);
```

---

## Troubleshooting

### Issue: "connect ECONNREFUSED 127.0.0.1:3306"
**Solution**: Make sure MySQL/MariaDB is running
- XAMPP users: Start MySQL module
- Command line users: `mysql.server start` (Mac) or `mysql.exe` (Windows)

### Issue: "Access denied for user 'root'@'localhost'"
**Solution**: Check DB_USER and DB_PASSWORD in .env file

### Issue: "Unknown database 'scrapair_dev'"
**Solution**: Create the database manually:
```sql
CREATE DATABASE scrapair_dev;
```

### Issue: Migration errors
**Solution**: Check migration file syntax and ensure tables don't already exist

---

## Next Steps

1. ✅ Update models and services to use Sequelize instead of in-memory storage
2. ✅ Add error handling and validation using Sequelize validators
3. ✅ Create seeders for sample data
4. ✅ Set up logging and monitoring
5. ✅ Create backup strategy for production database

---

## Security Notes

- **Passwords**: Always hash with bcryptjs (done automatically)
- **JWT_SECRET**: Use a strong, unique secret in production
- **DB_PASSWORD**: Never commit actual passwords to git
- **CORS_ORIGIN**: Restrict to your frontend domain
- **SQL Injection**: Sequelize parameterized queries prevent this

---

## Database Backup (Production)

```bash
# Backup
mysqldump -u root -p scrapair_prod > scrapair_prod_backup.sql

# Restore
mysql -u root -p scrapair_prod < scrapair_prod_backup.sql
```

---

Last Updated: January 12, 2026
