# PerfumeHub Backend

Backend API for PerfumeHub e-commerce platform.

## Tech Stack

- Node.js + Express
- MySQL 8.x (via XAMPP)
- Prisma ORM
- JWT Authentication
- bcrypt for password hashing

## Prerequisites

1. Node.js 18+ installed
2. XAMPP with MySQL running
3. Database `perfumehub` created in phpMyAdmin

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update with your MySQL credentials:

```env
DATABASE_URL="mysql://root:@localhost:3306/perfumehub"
```

### 3. Generate Prisma Client

```bash
npm run prisma:generate
```

### 4. Run Database Migration

```bash
npm run prisma:migrate
```

### 5. Seed Database with Sample Data

```bash
npm run prisma:seed
```

### 6. Start Development Server

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## Test Credentials

**Admin Account:**

- Email: `admin@perfumehub.com`
- Password: `admin123`

**Customer Account:**

- Email: `customer@test.com`
- Password: `customer123`

## API Endpoints

### Health Check

- `GET /health` - Check if API is running

### Authentication (Coming in next steps)

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## Project Structure

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Authentication, validation, error handling
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions (JWT, password)
│   └── app.js           # Express app setup
├── prisma/
│   ├── schema.prisma    # Database schema
│   ├── migrations/      # Database migrations
│   └── seed.js          # Database seeding
├── uploads/             # File uploads
├── .env                 # Environment variables
└── server.js            # Server entry point
```

## Database Schema

- **users** - User accounts (admin/customer)
- **addresses** - User delivery addresses
- **brands** - Perfume brands
- **categories** - Product categories
- **products** - Perfume products
- **product_images** - Product images
- **carts** - Shopping carts
- **cart_items** - Cart items
- **orders** - Customer orders
- **order_items** - Order items

## Development

To view database in GUI:

```bash
npm run prisma:studio
```

This will open Prisma Studio at `http://localhost:5555`
