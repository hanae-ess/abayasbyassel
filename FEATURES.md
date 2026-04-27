# Features & Components Documentation

## Frontend Features

### Pages

#### 1. Home Page (`Home.jsx`)
- Hero banner with call-to-action buttons
- Featured products showcase
- New collection section
- Promotional banners
- Features highlights (Quality, Shipping, Returns)

#### 2. Shop Page (`Shop.jsx`)
- Product grid with responsive layout
- Advanced filtering:
  - Search by name
  - Filter by category
  - Price range filter
- Pagination (ready for implementation)
- Product count display

#### 3. Product Detail Page (`ProductDetail.jsx`)
- Multiple product images with gallery
- Detailed product description
- Price display with discount
- Size selection
- Color selection with color preview
- Quantity selector
- Stock status indicator
- Add to cart with validation
- Material and care information

#### 4. Shopping Cart (`Cart.jsx`)
- Cart items list with images
- Quantity adjustment (increase/decrease)
- Remove item functionality
- Real-time total calculation
- Subtotal, shipping, tax breakdown
- Free shipping threshold indicator
- Continue shopping link
- Proceed to checkout button

#### 5. Checkout Page (`Checkout.jsx`)
- Shipping information form
- Address fields:
  - Full name
  - Street address
  - City, state, zip code
  - Country
  - Phone number
- Payment method selection:
  - Cash on Delivery
  - Credit Card
  - PayPal
  - Bank Transfer
- Order summary sidebar
- Order placement with validation

#### 6. User Account Page (`Account.jsx`)
- Tabbed interface
- **Orders Tab**: 
  - List of user orders
  - Order status badges
  - Order date and total
  - View order details
- **Profile Tab**:
  - Edit profile information
  - Update phone number
  - Update address fields
- Logout functionality

#### 7. About Page (`About.jsx`)
- Company story
- Mission statement
- Core values (Quality, Authenticity, Community)
- Team introduction

#### 8. Contact Page (`Contact.jsx`)
- Contact form
- Phone numbers
- Email addresses
- Physical address
- Social media links
- Map integration ready

#### 9. Admin Dashboard (`AdminDashboard.jsx`)
- Dashboard overview with statistics
- Order management table
- User management table
- Order status distribution chart
- Real-time analytics

#### 10. Order Detail Page (`OrderDetail.jsx`)
- Complete order information
- Order status display
- Tracking number
- Itemized list
- Shipping address
- Order summary with costs

### Components

#### Header (`Header.jsx`)
- Logo and brand name
- Navigation menu
- Search functionality
- Cart icon with item count badge
- User authentication menu
- Mobile responsive hamburger menu

#### Footer (`Footer.jsx`)
- About section
- Quick links
- Customer service links
- Contact information
- Social media links
- Copyright notice

#### ProductCard (`ProductCard.jsx`)
- Product image with hover effect
- Product name (truncated)
- Star rating display
- Price display
- Size selector
- Color selector
- Add to cart button
- Wishlist button (UI only)

### State Management (Zustand)

**Authentication State**
- token
- user object
- isAuthenticated boolean
- setAuth(token, user)
- logout()

**Cart State**
- cart array
- addToCart(product, quantity, size, color)
- removeFromCart(productId, size, color)
- updateCartItem(productId, quantity, size, color)
- clearCart()

**Persistence**
- All state persisted to localStorage
- Auto-hydration on app load

### Services (API)

**Authentication**
- registerUser(data)
- loginUser(data)
- getProfile()
- updateProfile(data)

**Products**
- getAllProducts(params)
- getProduct(id)
- createProduct(data) - Admin
- updateProduct(id, data) - Admin
- deleteProduct(id) - Admin

**Orders**
- createOrder(data)
- getOrders()
- getOrder(id)
- getAllOrders() - Admin
- updateOrder(id, data) - Admin
- getOrderStats() - Admin

**Users**
- getAllUsers() - Admin
- getUser(id) - Admin
- updateUser(id, data) - Admin
- deleteUser(id) - Admin
- getUserStats() - Admin

### Styling

**Tailwind CSS Configuration**
- Custom color palette
- Extended theme colors
- Responsive utilities
- Component-level styles in CSS file

**CSS Classes**
- `.btn` - Button base styles
- `.btn-primary`, `.btn-secondary`, `.btn-accent`, `.btn-outline`
- `.section-title` - Section heading styles
- `.product-card` - Card styles
- `.fade-in`, `.slide-in` - Animations

---

## Backend Features

### Models

#### User Model
- name (required)
- email (unique, required)
- password (hashed, required)
- phone (optional)
- address (embedded document)
- isAdmin (boolean, default: false)
- profileImage (optional)
- timestamps

#### Product Model
- name (required)
- description (required)
- price (required)
- category (enum: traditional, modern, formal, casual, embroidered)
- images (array)
- sizes (array with defaults)
- colors (array of objects with name and code)
- stock (required)
- rating (0-5)
- reviews (array)
- material (optional)
- care (optional)
- featured (boolean, default: false)
- timestamps

#### Order Model
- user (reference to User, required)
- items (array with product details)
- totalPrice (required)
- subtotal (required)
- shippingCost (calculated)
- tax (calculated at 10%)
- shippingAddress (embedded document)
- paymentMethod (enum: credit-card, paypal, bank-transfer, cod)
- status (enum: pending, processing, shipped, delivered, cancelled)
- trackingNumber (optional)
- isDelivered (boolean)
- deliveredAt (date)
- timestamps

### Controllers

#### Auth Controller
- `register` - User registration
- `login` - User authentication
- `getMe` - Get current user profile
- `updateProfile` - Update user information

#### Product Controller
- `getAllProducts` - Get products with filters
- `getProduct` - Get single product
- `createProduct` - Create new product (Admin)
- `updateProduct` - Update product (Admin)
- `deleteProduct` - Delete product (Admin)

#### Order Controller
- `createOrder` - Create new order
- `getAllOrders` - Get all orders (Admin)
- `getUserOrders` - Get user's orders
- `getOrder` - Get order details
- `updateOrder` - Update order status (Admin)
- `getOrderStats` - Get statistics (Admin)

#### User Controller
- `getAllUsers` - Get all users (Admin)
- `getUser` - Get user details (Admin)
- `updateUser` - Update user (Admin)
- `deleteUser` - Delete user (Admin)
- `getUserStats` - Get user statistics (Admin)

### Middleware

#### Auth Middleware (`auth.js`)
- `protect` - Verify JWT token
- `admin` - Check admin status

#### Error Handler Middleware (`errorHandler.js`)
- Global error handling

### Routes

#### Auth Routes
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me` (Protected)
- PUT `/api/auth/profile` (Protected)

#### Product Routes
- GET `/api/products`
- GET `/api/products/:id`
- POST `/api/products` (Admin)
- PUT `/api/products/:id` (Admin)
- DELETE `/api/products/:id` (Admin)

#### Order Routes
- POST `/api/orders` (Protected)
- GET `/api/orders/user/my-orders` (Protected)
- GET `/api/orders/:id` (Protected)
- GET `/api/orders` (Admin)
- PUT `/api/orders/:id` (Admin)
- GET `/api/orders/stats/dashboard` (Admin)

#### User Routes
- GET `/api/users` (Admin)
- GET `/api/users/:id` (Admin)
- PUT `/api/users/:id` (Admin)
- DELETE `/api/users/:id` (Admin)
- GET `/api/users/stats/dashboard` (Admin)

### Utilities

#### Auth Utils (`auth.js`)
- `generateToken(id, isAdmin)` - Create JWT token
- `sendTokenResponse(user, statusCode, res)` - Send auth response

---

## Security Features

### Authentication
- JWT-based token authentication
- 30-day token expiration
- Secure password hashing with bcryptjs (10 salt rounds)

### Authorization
- Route protection middleware
- Admin-only endpoints
- User-specific data access control

### Data Validation
- Email validation
- Required field validation
- Price and stock validation
- Address validation

### Error Handling
- Comprehensive error messages
- Validation error responses
- Secure error logging

---

## Performance Optimizations

### Frontend
- Code splitting
- Image lazy loading ready
- Optimized renders with React hooks
- State persistence
- Tailwind CSS minification

### Backend
- Indexed MongoDB queries
- Pagination ready
- Efficient aggregation pipelines
- Connection pooling

---

## Accessibility Features

- Semantic HTML structure
- ARIA labels ready
- Keyboard navigation support
- Color contrast compliance
- Form validation messages
- Error announcements

---

## Responsive Design

### Breakpoints
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

### Mobile Features
- Touch-friendly buttons
- Responsive grid layouts
- Hamburger navigation menu
- Optimized images
- Fast loading

---

## Future Enhancement Recommendations

1. **Payment Integration**
   - Stripe integration
   - PayPal integration
   - Payment confirmation

2. **Email Notifications**
   - Order confirmation
   - Shipping updates
   - Password reset

3. **Advanced Features**
   - Wishlist functionality
   - Product reviews and ratings
   - Inventory management
   - Coupon/discount system

4. **Analytics**
   - Google Analytics integration
   - Conversion tracking
   - User behavior analysis

5. **SEO**
   - Meta tags
   - Structured data
   - Sitemap generation

6. **Internationalization**
   - Multi-language support
   - Currency conversion
   - Regional customization
