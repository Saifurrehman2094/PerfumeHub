# PerfumeHub - Alternative Frontend

A bold, high-contrast alternative UI for PerfumeHub e-commerce platform.

## Design Features

- **Bold & High-Contrast**: Dark theme with red/primary color accents
- **Monospace Typography**: JetBrains Mono font for a technical, modern look
- **Sidebar Navigation**: Fixed sidebar instead of top navigation
- **Table/List Layouts**: Data displayed in tables instead of cards
- **Tailwind CSS**: Utility-first CSS framework
- **Sharp Edges**: No rounded corners - rectangular design language

## Tech Stack

- **React 18.3** - UI library
- **Vite 6.0** - Build tool
- **Tailwind CSS 3.4** - Styling
- **React Router 6.28** - Routing
- **Axios 1.7** - API client

## Getting Started

### Installation

```bash
cd frontend-alt
npm install
```

### Development

```bash
npm run dev
```

The app will run on `http://localhost:5174` (different port from main frontend).

### Backend Connection

This frontend connects to the same backend API as the original frontend:
- API Base URL: `http://localhost:5000/api`
- Ensure the backend server is running

## Project Structure

```
frontend-alt/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Sidebar navigation
│   │   └── ProtectedRoute.jsx   # Route protection
│   ├── context/
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── CartContext.jsx      # Shopping cart state
│   ├── pages/
│   │   ├── Home.jsx             # Home page
│   │   ├── Login.jsx            # Login page
│   │   ├── Register.jsx         # Registration
│   │   ├── Products.jsx         # Product catalog (table view)
│   │   ├── ProductDetail.jsx    # Product details
│   │   ├── Cart.jsx             # Shopping cart
│   │   ├── Checkout.jsx         # Checkout process
│   │   ├── Orders.jsx           # Order history
│   │   ├── OrderDetail.jsx      # Order details
│   │   ├── AdminDashboard.jsx   # Admin dashboard
│   │   ├── AdminProducts.jsx    # Product management
│   │   ├── AdminOrders.jsx      # Order management
│   │   └── AdminUsers.jsx       # User management
│   ├── services/
│   │   ├── api.js               # Axios instance
│   │   ├── authService.js       # Auth API calls
│   │   ├── productService.js    # Product API calls
│   │   ├── cartService.js       # Cart API calls
│   │   ├── orderService.js      # Order API calls
│   │   └── adminService.js      # Admin API calls
│   ├── utils/
│   │   └── helpers.js           # Utility functions
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Key Differences from Original Frontend

### Visual Design
- **Color Scheme**: Dark black background with red primary color vs. light/blue theme
- **Typography**: Monospace (JetBrains Mono) vs. sans-serif
- **Layout**: Sidebar navigation vs. top navbar
- **Data Display**: Tables/lists vs. card grids
- **Borders**: Sharp rectangular vs. rounded corners

### CSS Framework
- **Tailwind CSS** with utility classes vs. **Bootstrap** with components
- Custom design system in `tailwind.config.js`
- No external UI component library

### Component Structure
- Sidebar component replaces Navbar + Footer
- Table-based product listings
- List-based layouts throughout

## API Integration

Uses the same backend API endpoints:
- `/api/auth/*` - Authentication
- `/api/products/*` - Products
- `/api/cart/*` - Shopping cart
- `/api/orders/*` - Orders
- `/api/admin/*` - Admin operations

## User Roles

### Customer
- Browse products (table view)
- Add to cart
- Checkout
- View orders

### Admin  
- Dashboard with statistics
- Manage products (CRUD)
- Manage orders (status updates)
- Manage users (role/status changes)

## Credentials

Same as main frontend:
- **Admin**: admin@perfumehub.com / admin123
- **Customer**: customer@test.com / customer123

## Notes

- Runs on port **5174** to avoid conflict with original frontend (5173)
- Uses exact same backend API
- No existing files were modified
- Completely independent codebase
- Can run simultaneously with original frontend
