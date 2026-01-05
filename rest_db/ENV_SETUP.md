# Environment Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

This will install `mysql2` package for database connectivity.

## Step 2: Create .env.local File

Create a file named `.env.local` in the root directory (`/Users/aleynakiran/Desktop/rest_db/.env.local`)

Add the following content with your database credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=restaurantdb
```

**Important:** Replace `your_mysql_password` with your actual MySQL password.

## Step 3: Verify Database

Make sure:
1. MySQL server is running
2. Database `restaurantdb` exists
3. All tables are created (run `restaurant_database.sql` if needed)
4. Stored procedure `sp_create_reservation` exists

## Step 4: Test Connection

Start the development server:
```bash
npm run dev
```

Then visit:
- `http://localhost:3002/api/tables` - Should return table data
- `http://localhost:3002/api/menu-categories` - Should return categories

If you see JSON data, the connection is working!

## Troubleshooting

**Error: "Access denied for user"**
- Check your DB_USER and DB_PASSWORD in `.env.local`
- Make sure MySQL user has access to `restaurantdb` database

**Error: "Unknown database 'restaurantdb'"**
- Create the database: `CREATE DATABASE restaurantdb;`
- Run `restaurant_database.sql` to create tables

**Error: "ECONNREFUSED"**
- Make sure MySQL server is running
- Check DB_HOST and DB_PORT are correct

