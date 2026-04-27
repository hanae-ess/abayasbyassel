# AbayasByAssel - MERN Stack E-Commerce Platform

A modern, elegant, and fully responsive e-commerce platform for selling premium abayas online. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring a complete admin dashboard, authentication system, and order management.

## 🌟 Features

### Frontend Features
- **Home Page**: Hero banner, featured products, new collections, promotions
- **Shop Page**: Product grid with advanced filters (price, size, color, category)
- **Product Details**: Multiple images, descriptions, size/color selection, reviews
- **Shopping Cart**: Add, remove, update quantities with persistent storage
- **Checkout**: Complete checkout flow with shipping and payment options
- **User Account**: Registration, login, profile management, order history
- **Admin Dashboard**: Comprehensive statistics, order management, user management
- **Responsive Design**: Fully mobile-optimized with Tailwind CSS
- **Beautiful UI**: Luxury minimalist design with black, beige, white, and gold colors

### Backend Features
- **User Authentication**: JWT-based secure authentication
- **Product Management**: Full CRUD operations with filtering
- **Order Management**: Complete order lifecycle (pending, processing, shipped, delivered)
- **User Management**: Admin controls for users
- **Security**: Protected routes, password hashing with bcrypt
- **Database**: MongoDB with Mongoose ODM
- **RESTful API**: Well-structured API endpoints

## 📋 Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- React Router v6
- Axios
- Zustand (State Management)
- React Icons
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcryptjs
- CORS

## 📁 Project Structure

```
abayasbyassel/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   └── auth.js
│   ├── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Auth.jsx
│   │   │   ├── Account.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── OrderDetail.jsx
│   │   ├── context/
│   │   │   └── store.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   MONGODB_URI=mongodb://localhost:27017/abayas-by-assel
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRE=30d
   PORT=5000
   NODE_ENV=development
   ```

5. **Start MongoDB**
   - Local: `mongod`
   - Or use MongoDB Atlas connection string

6. **Run server**
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env.local file**
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm start
   ```

   Application will run on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Product Endpoints
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Order Endpoints
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/user/my-orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order details (Protected)
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id` - Update order (Admin)
- `GET /api/orders/stats/dashboard` - Get order statistics (Admin)

### User Endpoints
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user details (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)
- `GET /api/users/stats/dashboard` - Get user statistics (Admin)

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for secure authentication:

1. **Login/Register**: User credentials are validated and a JWT token is issued
2. **Token Storage**: Token is stored in localStorage
3. **Protected Routes**: All protected endpoints require a valid token in Authorization header
4. **Admin Routes**: Additional `isAdmin` check for admin-only endpoints

## 💾 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: Object,
  isAdmin: Boolean,
  profileImage: String,
  timestamps: true
}
```

### Product Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  images: [String],
  sizes: [String],
  colors: [{name, code}],
  stock: Number,
  rating: Number,
  reviews: [Object],
  material: String,
  care: String,
  featured: Boolean,
  timestamps: true
}
```

### Order Model
```javascript
{
  user: ObjectId (ref: User),
  items: [{product, quantity, price, size, color}],
  totalPrice: Number,
  subtotal: Number,
  shippingCost: Number,
  tax: Number,
  shippingAddress: Object,
  paymentMethod: String,
  status: String,
  trackingNumber: String,
  timestamps: true
}
```

## 🎨 Design System

### Color Palette
- **Primary**: #000000 (Black)
- **Secondary**: #F5E6D3 (Beige)
- **Accent**: #D4AF37 (Gold)
- **Light**: #FFFFFF (White)
- **Dark**: #1A1A1A (Dark Gray)

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 📦 Running in Production

### Backend
```bash
# Build
npm install

# Start
npm start

# Environment: Set NODE_ENV=production
NODE_ENV=production npm start
```

### Frontend
```bash
# Build
npm run build

# This creates an optimized production build in the build/ folder
# Deploy to hosting service (Netlify, Vercel, etc.)
```

## 🧪 Sample Data

To populate the database with sample data, you can create products using the admin API:

```bash
POST /api/products
Authorization: Bearer <admin_token>

{
  "name": "Classic Black Abaya",
  "description": "Elegant black abaya with traditional embroidery",
  "price": 89.99,
  "category": "traditional",
  "images": ["image-url"],
  "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
  "colors": [{"name": "Black", "code": "#000000"}],
  "stock": 50,
  "material": "Premium black silk blend",
  "care": "Dry clean recommended"
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Protected Routes**: Route guards for authenticated pages
- **Admin Authorization**: Role-based access control
- **CORS**: Configured for security
- **Error Handling**: Comprehensive error handling middleware

## 📱 Mobile Optimization

- Mobile-first design approach
- Responsive images and layouts
- Touch-friendly buttons and interactions
- Fast loading times
- Optimized assets

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access (if using Atlas)

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### CORS Errors
- Ensure frontend URL is correct in API calls
- Check CORS configuration in server.js

### Token Expired
- Clear localStorage and login again
- Adjust JWT_EXPIRE in .env if needed

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support and inquiries:
- Email: info@abayasbyassel.com
- Phone: +1 (555) 000-0000

## 🎯 Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Inventory management
- [ ] Analytics dashboard
- [ ] Social login (Google, Facebook)
- [ ] Multi-language support
- [ ] Coupon/Discount system
- [ ] Shipping integration

---

**Built with ❤️ for elegant fashion**
