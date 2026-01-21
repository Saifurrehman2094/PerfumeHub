# PerfumeHub Frontend

React-based frontend for PerfumeHub e-commerce platform.

## Tech Stack

- **React 18.3.1** - UI library
- **Vite 6.0.6** - Build tool & dev server
- **React Router 6.28.0** - Client-side routing
- **Bootstrap 5.3.3** - CSS framework
- **React Bootstrap 2.10.6** - Bootstrap components for React
- **Axios 1.7.9** - HTTP client
- **React Icons** - Icon library

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/         # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loading.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   └── product/        # Product-related components
│   │       ├── ProductCard.jsx
│   │       └── ProductGrid.jsx
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx     # Authentication state
│   │   └── CartContext.jsx     # Shopping cart state
│   ├── pages/              # Page components (routes)
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Orders.jsx
│   │   └── OrderDetail.jsx
│   ├── services/           # API service layer
│   │   ├── api.js              # Axios instance & interceptors
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   └── orderService.js
│   ├── utils/              # Helper functions
│   │   └── helpers.js
│   ├── App.jsx             # Main app component with routes
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── .env                    # Environment variables
├── vite.config.js          # Vite configuration
├── index.html              # HTML entry point
└── package.json
```

## Features

### 1. Authentication

- User registration with validation
- User login with JWT tokens
- Automatic token refresh
- Protected routes for authenticated users
- Persistent login (localStorage)

### 2. Product Browsing

- Homepage with featured products
- Product listing with filters
  - Filter by brand
  - Filter by category
  - Search by name
  - Sort by price/name
- Product detail page with:
  - Image gallery
  - Product specifications
  - Stock status
  - Add to cart functionality
  - Related products

### 3. Shopping Cart

- Add/remove products
- Update quantities
- Real-time price calculation
- Stock validation
- Cart badge in navbar
- Persistent cart (backend)

### 4. Checkout

- Shipping address form
- Order summary
- Shipping cost calculation
- Cash on Delivery payment
- Order placement

### 5. Order Management

- Order history listing
- Order detail view
- Order status tracking
- Order timeline

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Backend server running on http://localhost:5000

### Installation

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   Create/edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:

```bash
npm run dev
```

5. Open browser at http://localhost:5173

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally

## Context Providers

### AuthContext

Manages authentication state and provides:

- `user` - Current user object
- `loading` - Auth loading state
- `login(email, password)` - Login function
- `register(userData)` - Registration function
- `logout()` - Logout function

### CartContext

Manages shopping cart state and provides:

- `cart` - Current cart object with items
- `loading` - Cart loading state
- `addToCart(productId, quantity)` - Add item to cart
- `updateQuantity(itemId, quantity)` - Update item quantity
- `removeFromCart(itemId)` - Remove item from cart
- `clearCart()` - Clear entire cart

## API Services

### authService

- `login(email, password)` - Authenticate user
- `register(userData)` - Create new account
- `logout()` - Log out user
- `getCurrentUser()` - Get current user info

### productService

- `getAllProducts(filters)` - Get products with filters
- `getProductBySlug(slug)` - Get single product
- `getFeaturedProducts()` - Get featured products

### cartService

- `getCart()` - Get user's cart
- `addToCart(productId, quantity)` - Add item
- `updateCartItem(itemId, quantity)` - Update quantity
- `removeFromCart(itemId)` - Remove item

### orderService

- `createOrder(orderData)` - Place new order
- `getMyOrders()` - Get user's orders
- `getOrderById(orderId)` - Get order details

## Component Usage Examples

### Using AuthContext

```jsx
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, login, logout } = useAuth();

  if (!user) {
    return <button onClick={() => login(email, password)}>Login</button>;
  }

  return <button onClick={logout}>Logout</button>;
}
```

### Using CartContext

```jsx
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return <button onClick={() => addToCart(product.id, 1)}>Add to Cart</button>;
}
```

### Protected Route

```jsx
import ProtectedRoute from "./components/common/ProtectedRoute";

<Route
  path="/checkout"
  element={
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  }
/>;
```

## Styling

### Bootstrap Classes

The project uses Bootstrap 5 utility classes extensively:

- `py-5` - Padding top/bottom
- `mb-3` - Margin bottom
- `d-flex` - Flexbox display
- `text-muted` - Muted text color
- `btn btn-primary` - Primary button style

### Custom Styles

Global custom styles are in `src/index.css`

## Routing

| Route             | Component     | Access    | Description                     |
| ----------------- | ------------- | --------- | ------------------------------- |
| `/`               | Home          | Public    | Homepage with featured products |
| `/login`          | Login         | Public    | User login                      |
| `/register`       | Register      | Public    | User registration               |
| `/products`       | Products      | Public    | Product listing with filters    |
| `/products/:slug` | ProductDetail | Public    | Single product details          |
| `/cart`           | Cart          | Protected | Shopping cart                   |
| `/checkout`       | Checkout      | Protected | Checkout form                   |
| `/orders`         | Orders        | Protected | Order history                   |
| `/orders/:id`     | OrderDetail   | Protected | Order details                   |

## Test Accounts

Use these accounts to test the frontend:

**Admin Account:**

- Email: `admin@perfumehub.com`
- Password: `admin123`

**Customer Account:**

- Email: `customer@test.com`
- Password: `customer123`

## Common Issues & Solutions

### Issue: API calls failing

**Solution:** Ensure backend server is running on port 5000 and VITE_API_URL is correct

### Issue: Cart not updating

**Solution:** Check if user is logged in (cart requires authentication)

### Issue: Images not loading

**Solution:** Check if backend has seeded products with valid image URLs

### Issue: Build errors

**Solution:** Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Code Splitting** - React Router automatically code-splits by route
2. **Image Optimization** - Use optimized images in production
3. **Lazy Loading** - Use React.lazy() for heavy components
4. **Memoization** - Use React.memo() for expensive renders

## Future Enhancements

- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Advanced search with filters
- [ ] User profile management
- [ ] Order tracking with real-time updates
- [ ] Multiple payment methods
- [ ] Social media login
- [ ] Email notifications
- [ ] Admin dashboard

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

MIT License - See LICENSE file for details
