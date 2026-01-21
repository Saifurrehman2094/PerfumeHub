# Admin vs User Functionality Guide

## Overview

PerfumeHub now has complete role-based access control (RBAC) with distinct functionality for Admin users and regular Customer users. All data is dynamically retrieved from the MySQL database using Prisma ORM.

## User Roles

### 1. CUSTOMER (Regular Users)

**Capabilities:**

- Browse and search products
- View product details
- Add products to cart
- Place orders
- View their order history
- Manage their profile

**Access Restrictions:**

- Cannot access admin dashboard
- Cannot manage products, brands, or categories
- Cannot view other users' information
- Cannot change order statuses

### 2. ADMIN (Store Managers)

**Capabilities:**

- Full store management access
- Dashboard with statistics and analytics
- Manage all products (create, edit, delete, toggle status)
- Manage orders (view all, update status)
- Manage brands and categories
- Manage users (view, activate/deactivate)
- View low stock alerts
- Access to all CUSTOMER features

**Access:**

- Dedicated admin dashboard at `/admin`
- Specialized management pages
- Admin-only API endpoints protected by middleware

---

## Backend Implementation

### Admin Routes

**Base Path:** `/api/admin`

All admin routes are protected by:

1. `authMiddleware` - Verifies JWT token
2. `requireAdmin` - Ensures user has ADMIN role

#### Dashboard & Statistics

```javascript
GET / api / admin / stats;
// Returns:
// - Total products, orders, users
// - Pending orders count
// - Total revenue
// - Recent orders
// - Low stock products
```

#### Product Management

```javascript
GET    /api/admin/products/all      // Get all products (including inactive)
POST   /api/admin/products           // Create new product
PUT    /api/admin/products/:id       // Update product
DELETE /api/admin/products/:id       // Delete product
PATCH  /api/admin/products/:id/toggle // Toggle active status
```

#### Brand Management

```javascript
POST   /api/admin/brands             // Create brand
PUT    /api/admin/brands/:id         // Update brand
DELETE /api/admin/brands/:id         // Delete brand
```

#### Category Management

```javascript
POST   /api/admin/categories         // Create category
PUT    /api/admin/categories/:id     // Update category
DELETE /api/admin/categories/:id     // Delete category
```

#### Order Management

```javascript
GET   /api/admin/orders              // Get all orders
PATCH /api/admin/orders/:id/status   // Update order status
```

#### User Management

```javascript
GET   /api/admin/users               // Get all users
PATCH /api/admin/users/:id/toggle    // Toggle user active status
```

### Admin Controller

**File:** `backend/src/controllers/adminController.js`

Key functions:

- `getDashboardStats()` - Aggregates platform statistics
- `getAllProducts()` - Retrieves all products including inactive ones
- `createProduct()`, `updateProduct()`, `deleteProduct()`
- `getAllOrders()`, `updateOrderStatus()`
- `createBrand()`, `updateBrand()`, `deleteBrand()`
- `createCategory()`, `updateCategory()`, `deleteCategory()`
- `getAllUsers()`, `toggleUserStatus()`

### Middleware Protection

**File:** `backend/src/middleware/roleMiddleware.js`

```javascript
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin privileges required.",
    });
  }
  next();
};
```

---

## Frontend Implementation

### Admin Pages

#### 1. Admin Dashboard (`/admin`)

**File:** `frontend/src/pages/AdminDashboard.jsx`

Features:

- Statistics cards (products, orders, users, pending orders)
- Total revenue display
- Quick action buttons
- Low stock alerts table
- Recent orders table

#### 2. Manage Products (`/admin/products`)

**File:** `frontend/src/pages/AdminProducts.jsx`

Features:

- Complete product list (including inactive)
- Create new products with modal form
- Edit existing products
- Delete products
- Toggle active/inactive status
- View stock levels with color-coded badges
- See featured products

#### 3. Manage Orders (`/admin/orders`)

**File:** `frontend/src/pages/AdminOrders.jsx`

Features:

- View all platform orders
- Filter by order status
- Update order status (Pending → Confirmed → Processing → Shipped → Delivered)
- View customer details
- See payment status

#### 4. Manage Users (`/admin/users`)

**File:** `frontend/src/pages/AdminUsers.jsx`

Features:

- View all registered users
- Filter by role (Customer/Admin)
- Activate/deactivate customer accounts
- View order count per user
- Cannot deactivate admin users

#### 5. Manage Brands & Categories (`/admin/brands`, `/admin/categories`)

**File:** `frontend/src/pages/AdminBrandsCategories.jsx`

Features:

- Tabbed interface for brands and categories
- Create new brands and categories
- Edit existing ones
- Delete (if no associated products)

### Admin Service

**File:** `frontend/src/services/adminService.js`

Centralized API calls for all admin operations:

```javascript
adminService.getDashboardStats();
adminService.getAllProducts();
adminService.createProduct(data);
adminService.updateProduct(id, data);
adminService.deleteProduct(id);
adminService.getAllOrders(params);
adminService.updateOrderStatus(id, status);
// ... and more
```

### Protected Routes

**File:** `frontend/src/components/common/ProtectedRoute.jsx`

Enhanced to support admin-only routes:

```javascript
<ProtectedRoute adminOnly>
  <AdminDashboard />
</ProtectedRoute>
```

### Navigation

**File:** `frontend/src/components/common/Navbar.jsx`

Dynamic menu based on user role:

- **Customers:** See cart, profile, orders
- **Admins:** See admin dashboard, manage products, orders, brands, users
- Cart is hidden for admin users

---

## Dynamic Data Retrieval

### All Data is Database-Driven

#### Products

```javascript
// Public products (active only)
GET / api / products;
// Uses: prisma.product.findMany({ where: { isActive: true } })

// Admin products (all)
GET / api / admin / products / all;
// Uses: prisma.product.findMany() - no status filter
```

#### Brands & Categories

```javascript
GET / api / brands;
GET / api / categories;
// Dynamically fetched from database with Prisma
```

#### Orders

```javascript
// Customer: Only their orders
GET / api / orders;
// Uses: prisma.order.findMany({ where: { userId: req.user.id } })

// Admin: All orders
GET / api / admin / orders;
// Uses: prisma.order.findMany() - all orders with user details
```

#### Users

```javascript
// Admin only
GET / api / admin / users;
// Uses: prisma.user.findMany() with order counts
```

### Database Schema

**File:** `backend/prisma/schema.prisma`

9 interconnected tables:

- `users` - User accounts with role field
- `addresses` - Shipping addresses
- `brands` - Product brands
- `categories` - Product categories
- `products` - Product catalog
- `product_images` - Product images
- `carts` - Shopping carts
- `cart_items` - Cart items
- `orders` - Customer orders
- `order_items` - Order details

---

## Test Credentials

### Admin Account

```
Email: admin@perfumehub.com
Password: admin123
```

### Customer Account

```
Email: customer@test.com
Password: customer123
```

---

## Key Differences Summary

| Feature             | Customer         | Admin           |
| ------------------- | ---------------- | --------------- |
| View Products       | ✅ Active only   | ✅ All products |
| Add to Cart         | ✅               | ❌              |
| Place Orders        | ✅ Own orders    | ❌              |
| View Orders         | ✅ Own orders    | ✅ All orders   |
| Manage Products     | ❌               | ✅ Full CRUD    |
| Manage Brands       | ❌               | ✅ Full CRUD    |
| Manage Categories   | ❌               | ✅ Full CRUD    |
| Update Order Status | ❌               | ✅              |
| View Dashboard      | ❌               | ✅              |
| Manage Users        | ❌               | ✅              |
| Access Admin Routes | ❌ 403 Forbidden | ✅              |

---

## Security Features

1. **JWT Authentication:** All routes require valid token
2. **Role-Based Middleware:** Admin routes protected by `requireAdmin`
3. **Frontend Guards:** `ProtectedRoute` with `adminOnly` prop
4. **Auto-Redirect:** Non-admin users redirected if they try to access admin pages
5. **API Authorization:** Backend validates role before processing admin requests

---

## How to Use

### As Admin:

1. Login with admin credentials
2. Navigate to "Admin Dashboard" from user menu
3. Use dashboard cards or quick actions to manage:
   - Products (add, edit, delete, toggle status)
   - Orders (view all, update status)
   - Brands & Categories (CRUD operations)
   - Users (view, activate/deactivate)
4. Monitor low stock alerts
5. View platform statistics

### As Customer:

1. Login with customer credentials
2. Browse products
3. Add to cart and checkout
4. View order history
5. Cannot access any admin features

---

## API Testing

Use the admin token in Authorization header:

```bash
# Login as admin
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@perfumehub.com","password":"admin123"}'

# Use returned token
curl http://localhost:5000/api/admin/stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Data Flow

### Example: Creating a Product (Admin Only)

1. **Frontend:** Admin fills product form in `AdminProducts.jsx`
2. **Service:** `adminService.createProduct(data)` called
3. **API Request:** `POST /api/admin/products` with JWT token
4. **Middleware:**
   - `authMiddleware` verifies token
   - `requireAdmin` checks role === "ADMIN"
5. **Controller:** `createProduct()` in `adminController.js`
6. **Database:** `prisma.product.create()` inserts to MySQL
7. **Response:** Success message returned to frontend
8. **UI Update:** Product list refreshed, modal closed

---

## Conclusion

The PerfumeHub platform now has complete separation of concerns between admin and customer users:

- ✅ All data is dynamically retrieved from the database
- ✅ No hardcoded products, brands, or categories
- ✅ Role-based access control on backend and frontend
- ✅ Admin has full store management capabilities
- ✅ Customers have shopping and order management
- ✅ Secure API endpoints with middleware protection
- ✅ Intuitive admin dashboard with statistics
- ✅ Complete CRUD operations for all entities

Both roles use the same database, but with different access levels and capabilities appropriate to their needs.
