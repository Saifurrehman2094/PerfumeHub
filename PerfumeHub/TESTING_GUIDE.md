# Quick Start Guide - Testing Admin vs User Functionality

## Prerequisites

- MySQL server running (via XAMPP or standalone)
- Node.js installed
- Database already set up with seed data

## Starting the Application

### 1. Start Backend Server

```bash
cd backend
npm start
```

Server will start on `http://localhost:5000`

### 2. Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Frontend will start on `http://localhost:5173`

---

## Testing Admin Functionality

### 1. Login as Admin

1. Navigate to `http://localhost:5173/login`
2. Enter credentials:
   - Email: `admin@perfumehub.com`
   - Password: `admin123`
3. Click "Login"
4. You'll be redirected to the home page

### 2. Access Admin Dashboard

1. Click on your name in the top-right navbar
2. Notice the dropdown shows admin options:
   - Admin Dashboard
   - Manage Products
   - Manage Orders
   - Manage Brands
   - Manage Users
3. Click "Admin Dashboard"
4. You should see:
   - Statistics cards (products, orders, users, pending)
   - Revenue total
   - Low stock alerts (if any)
   - Recent orders table
   - Quick action buttons

### 3. Test Product Management

1. From dashboard, click "Manage Products" or navigate to `/admin/products`
2. You'll see all products (including inactive ones)
3. **Create New Product:**
   - Click "Add New Product"
   - Fill in the form:
     - Name: "Test Perfume"
     - Slug: "test-perfume"
     - Price: 5000
     - SKU: "TEST-001"
     - Stock: 50
     - Select a brand
     - Select a category
     - Choose gender
   - Click "Create Product"
   - Product appears in the list
4. **Edit Product:**
   - Click "Edit" on any product
   - Modify details
   - Click "Update Product"
5. **Toggle Status:**
   - Click "Toggle" to activate/deactivate
   - Badge changes color
6. **Delete Product:**
   - Click "Delete"
   - Confirm deletion

### 4. Test Order Management

1. Navigate to `/admin/orders`
2. View all orders from all customers
3. **Filter Orders:**
   - Use dropdown to filter by status
   - See only pending, confirmed, etc.
4. **Update Order Status:**
   - Click "Update Status" on any order
   - Select new status from dropdown
   - Click "Update Status"
   - Status badge changes

### 5. Test Brand & Category Management

1. Navigate to `/admin/brands`
2. **Add New Brand:**
   - Click "Add Brand"
   - Enter name: "Test Brand"
   - Enter description
   - Click "Create"
3. **Edit Brand:**
   - Click "Edit"
   - Modify details
   - Click "Update"
4. Switch to "Categories" tab
5. **Add New Category:**
   - Click "Add Category"
   - Name: "Test Category"
   - Slug: "test-category"
   - Click "Create"

### 6. Test User Management

1. Navigate to `/admin/users`
2. View all registered users
3. **Filter by Role:**
   - Select "Customers" to see only customers
   - Select "Admins" to see only admins
4. **Deactivate User:**
   - Find a customer account
   - Click "Deactivate"
   - Status changes to "Inactive"
5. **Reactivate User:**
   - Click "Activate"
   - Status changes to "Active"

### 7. Verify Admin Cannot Shop

1. Notice there's NO cart icon in navbar for admin
2. Try navigating to `/cart` - should work but cart will be empty
3. Admin account is for management only

---

## Testing Customer Functionality

### 1. Logout as Admin

1. Click on name in navbar
2. Click "Logout"

### 2. Login as Customer

1. Navigate to `/login`
2. Enter credentials:
   - Email: `customer@test.com`
   - Password: `customer123`
3. Click "Login"

### 3. Browse Products

1. Click "Products" in navbar
2. See only ACTIVE products (inactive products are hidden)
3. Use filters:
   - Search by name
   - Filter by brand
   - Filter by category
   - Filter by gender

### 4. Add to Cart

1. Click on any product
2. Change quantity if desired
3. Click "Add to Cart"
4. Notice cart badge updates
5. Click cart icon

### 5. Checkout

1. In cart, review items
2. Update quantities or remove items
3. Click "Proceed to Checkout"
4. Fill in shipping information:
   - Full Name
   - Phone
   - Address
   - City
   - Postal Code
5. Click "Place Order"
6. See order confirmation

### 6. View Orders

1. Click on name in navbar
2. Click "My Orders"
3. See only YOUR orders (not other customers')
4. Click on an order to view details

### 7. Verify Customer Cannot Access Admin

1. Try navigating to `/admin`
2. You'll be automatically redirected to home page
3. No admin options in navbar dropdown

---

## Testing API Endpoints (Optional)

### Using cURL or Postman

#### 1. Login to Get Token

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@perfumehub.com","password":"admin123"}'
```

Copy the `token` from response.

#### 2. Test Admin Endpoint

```bash
curl http://localhost:5000/api/admin/stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Should return dashboard statistics.

#### 3. Test Protected Route as Customer

```bash
# Login as customer first
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@test.com","password":"customer123"}'

# Try accessing admin endpoint with customer token
curl http://localhost:5000/api/admin/stats \
  -H "Authorization: Bearer CUSTOMER_TOKEN"
```

Should return 403 Forbidden error.

#### 4. Test Public Endpoints

```bash
# Get products (no auth required)
curl http://localhost:5000/api/products

# Get brands
curl http://localhost:5000/api/brands

# Get categories
curl http://localhost:5000/api/categories
```

---

## Verification Checklist

### Admin Functionality ✅

- [ ] Can login with admin credentials
- [ ] See admin dashboard with statistics
- [ ] Create new products
- [ ] Edit existing products
- [ ] Delete products
- [ ] Toggle product status
- [ ] View all orders
- [ ] Update order status
- [ ] Create/edit/delete brands
- [ ] Create/edit/delete categories
- [ ] View all users
- [ ] Deactivate/activate users
- [ ] No cart icon in navbar

### Customer Functionality ✅

- [ ] Can login with customer credentials
- [ ] See only active products
- [ ] Add products to cart
- [ ] View cart with correct items
- [ ] Checkout and place order
- [ ] View own orders only
- [ ] Cannot access /admin route
- [ ] No admin options in navbar

### Data Verification ✅

- [ ] All products from database (no hardcoded)
- [ ] All brands from database
- [ ] All categories from database
- [ ] Orders retrieved dynamically
- [ ] User data from database
- [ ] Statistics calculated in real-time

### Security ✅

- [ ] Admin endpoints require admin role
- [ ] Customer cannot access admin routes
- [ ] JWT tokens properly validated
- [ ] Role checked on backend
- [ ] Frontend redirects non-admin users

---

## Common Issues & Solutions

### Issue: Database Connection Error

**Solution:** Ensure MySQL is running in XAMPP and database exists

```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
```

### Issue: Cannot Login

**Solution:** Check if seed data was created

```bash
cd backend
npm run prisma:seed
```

### Issue: Admin Dashboard Empty

**Solution:** Ensure products and orders exist in database

### Issue: 403 Forbidden on Admin Routes

**Solution:** Verify you're logged in as admin, not customer

### Issue: Frontend Not Loading

**Solution:** Check if backend is running on port 5000

```bash
cd backend
npm start
```

---

## Next Steps

Once verified:

1. Create more test products
2. Test different order statuses
3. Create additional brands/categories
4. Register new customer accounts
5. Place multiple orders
6. Monitor admin dashboard updates

---

## Support

For issues or questions, refer to:

- [ADMIN_USER_GUIDE.md](ADMIN_USER_GUIDE.md) - Complete documentation
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Technical details
- Backend README: `backend/README.md`
- API Testing Guide: `backend/API_TESTING.md`

---

## Summary

✅ **Admin users** can manage the entire store through dedicated admin pages
✅ **Customer users** can shop and manage their orders
✅ **All data** is dynamically retrieved from the MySQL database
✅ **Security** is enforced on both frontend and backend
✅ **Role-based access** ensures proper functionality separation

Enjoy your fully functional e-commerce platform with complete admin/user separation!
