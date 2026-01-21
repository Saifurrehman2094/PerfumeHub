# PerfumeHub API Testing Guide

Base URL: `http://localhost:5000`

---

## 📝 **AUTHENTICATION ENDPOINTS**

### 1. Register New User

```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "testuser@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+92-300-1234567"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 3,
      "email": "testuser@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "+92-300-1234567",
      "role": "CUSTOMER",
      "isActive": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 2. Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "customer@test.com",
  "password": "customer123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 2,
      "email": "customer@test.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "CUSTOMER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 3. Get Current User Profile

```http
GET /api/auth/me
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": 2,
      "email": "customer@test.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "+92-321-9876543",
      "role": "CUSTOMER",
      "isActive": true
    }
  }
}
```

---

## 🛍️ **PRODUCT ENDPOINTS**

### 4. Get All Products

```http
GET /api/products
```

**With Filters:**

```http
GET /api/products?page=1&limit=12&search=dior&brandId=1&gender=MEN&minPrice=10000&maxPrice=50000&featured=true
```

**Response:**

```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": 1,
        "name": "Dior Sauvage Eau de Toilette",
        "slug": "dior-sauvage-edt-100ml",
        "price": "18500.00",
        "compareAtPrice": "22000.00",
        "stock": 25,
        "isFeatured": true,
        "brand": {
          "id": 1,
          "name": "Dior"
        },
        "category": {
          "id": 1,
          "name": "Men's Perfumes",
          "slug": "men-perfumes"
        },
        "images": []
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 5,
      "pages": 1
    }
  }
}
```

---

### 5. Get Featured Products

```http
GET /api/products/featured?limit=8
```

---

### 6. Get Single Product by Slug

```http
GET /api/products/dior-sauvage-edt-100ml
```

**Response:**

```json
{
  "success": true,
  "data": {
    "product": {
      "id": 1,
      "name": "Dior Sauvage Eau de Toilette",
      "slug": "dior-sauvage-edt-100ml",
      "description": "A radically fresh composition...",
      "price": "18500.00",
      "compareAtPrice": "22000.00",
      "sku": "DIOR-SAU-100",
      "stock": 25,
      "volume": 100,
      "fragranceType": "Eau de Toilette",
      "gender": "MEN",
      "brand": {
        "id": 1,
        "name": "Dior",
        "description": "French luxury fashion house..."
      },
      "category": {
        "id": 1,
        "name": "Men's Perfumes",
        "slug": "men-perfumes"
      }
    }
  }
}
```

---

### 7. Get All Brands

```http
GET /api/brands
```

**Response:**

```json
{
  "success": true,
  "data": {
    "brands": [
      {
        "id": 1,
        "name": "Dior",
        "description": "French luxury fashion house...",
        "logoUrl": null,
        "isActive": true
      }
    ]
  }
}
```

---

### 8. Get All Categories

```http
GET /api/categories
```

---

## 🛒 **CART ENDPOINTS** (Protected - Requires JWT)

### 9. Get User's Cart

```http
GET /api/cart
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "data": {
    "cart": {
      "id": 1,
      "userId": 2,
      "items": [
        {
          "id": 1,
          "productId": 1,
          "quantity": 2,
          "price": "18500.00",
          "product": {
            "name": "Dior Sauvage Eau de Toilette",
            "slug": "dior-sauvage-edt-100ml",
            "brand": {
              "name": "Dior"
            },
            "images": []
          }
        }
      ],
      "subtotal": 37000,
      "itemCount": 1
    }
  }
}
```

---

### 10. Add Item to Cart

```http
POST /api/cart/items
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

**Response:**

```json
{
  "success": true,
  "message": "Item added to cart",
  "data": {
    "cartItem": {
      "id": 1,
      "cartId": 1,
      "productId": 1,
      "quantity": 2,
      "price": "18500.00"
    }
  }
}
```

---

### 11. Update Cart Item Quantity

```http
PUT /api/cart/items/1
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "quantity": 3
}
```

---

### 12. Remove Item from Cart

```http
DELETE /api/cart/items/1
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**

```json
{
  "success": true,
  "message": "Item removed from cart"
}
```

---

### 13. Clear Cart

```http
DELETE /api/cart
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📦 **ORDER ENDPOINTS** (Protected - Requires JWT)

### 14. Create Order from Cart

```http
POST /api/orders
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "shippingFullName": "John Doe",
  "shippingPhone": "+92-300-1234567",
  "shippingAddress": "House 123, Street 45, Block A",
  "shippingCity": "Karachi",
  "shippingPostalCode": "75500",
  "notes": "Please call before delivery"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "order": {
      "id": 1,
      "orderNumber": "ORD-20260120-1234",
      "userId": 2,
      "status": "PENDING",
      "totalAmount": "37000.00",
      "paymentMethod": "CASH_ON_DELIVERY",
      "paymentStatus": "UNPAID",
      "items": [
        {
          "id": 1,
          "productId": 1,
          "quantity": 2,
          "price": "18500.00",
          "productName": "Dior Sauvage Eau de Toilette"
        }
      ]
    }
  }
}
```

---

### 15. Get User's Orders

```http
GET /api/orders?page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

---

### 16. Get Single Order Details

```http
GET /api/orders/1
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🧪 **Testing with cURL**

### Register:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\",\"firstName\":\"Test\",\"lastName\":\"User\"}"
```

### Login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"customer@test.com\",\"password\":\"customer123\"}"
```

### Get Products:

```bash
curl http://localhost:5000/api/products
```

### Add to Cart (replace TOKEN):

```bash
curl -X POST http://localhost:5000/api/cart/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"productId\":1,\"quantity\":2}"
```

---

## 🔐 **Test Credentials**

**Admin:**

- Email: `admin@perfumehub.com`
- Password: `admin123`

**Customer:**

- Email: `customer@test.com`
- Password: `customer123`

---

## ✅ **Success Response Format**

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## ❌ **Error Response Format**

```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

---

## 📊 **HTTP Status Codes**

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error
