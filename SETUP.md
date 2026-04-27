# AbayasByAssel - Installation & Setup Guide

## Quick Start Guide

### System Requirements
- Node.js v14+ 
- npm v6+ or yarn
- MongoDB 4.4+ (local or cloud)
- Git
- Code editor (VS Code recommended)

### Step 1: Clone/Extract Project

```bash
cd path/to/abayasbyassel
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# nano .env  (or edit in code editor)
```

**Sample .env configuration:**
```
MONGODB_URI=mongodb://localhost:27017/abayas-by-assel
JWT_SECRET=your-super-secret-key-min-32-characters
JWT_EXPIRE=30d
PORT=5000
NODE_ENV=development
```

**To use MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/abayas-by-assel?retryWrites=true&w=majority
```

```bash
# Start MongoDB (if local)
mongod

# In another terminal, start backend server
npm run dev
```

Server will run on: `http://localhost:5000`

### Step 3: Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file (optional)
# echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local

# Start development server
npm start
```

Application will open at: `http://localhost:3000`

## 🔑 First Admin Account Setup

1. **Register new user**:
   - Go to http://localhost:3000/register
   - Create account with email and password

2. **Make user admin** (via MongoDB or API):

**Option A: Using MongoDB Compass:**
1. Connect to MongoDB
2. Find `users` collection
3. Update the user document
4. Set `isAdmin` to `true`

**Option B: Using MongoDB CLI:**
```bash
mongo

use abayas-by-assel

db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { isAdmin: true } }
)
```

3. **Access Admin Dashboard**: http://localhost:3000/admin

## 📝 Creating Sample Products

Use API testing tool (Postman, Insomnia) or cURL:

```bash
# 1. Login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'

# 2. Copy the token from response

# 3. Create product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Classic Black Abaya",
    "description": "Elegant black abaya perfect for any occasion",
    "price": 89.99,
    "category": "traditional",
    "images": [
      "https://via.placeholder.com/500x500?text=Abaya+1",
      "https://via.placeholder.com/500x500?text=Abaya+2"
    ],
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
    "colors": [
      {"name": "Black", "code": "#000000"},
      {"name": "Navy", "code": "#001F3F"}
    ],
    "stock": 50,
    "featured": true,
    "material": "Premium silk blend",
    "care": "Dry clean recommended"
  }'
```

## 🚀 Development Workflow

### Running Both Servers Simultaneously

**Option 1: Using separate terminals**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

**Option 2: Using concurrently (npm package)**
```bash
# From root directory
npm install concurrently

# Add to root package.json:
{
  "scripts": {
    "start": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm start\""
  }
}

npm start
```

## 📋 Testing the Application

### User Flow Test
1. **Register**: `/register`
2. **Login**: `/login`
3. **Browse Products**: `/shop`
4. **View Product**: `/product/[id]`
5. **Add to Cart**: Click "Add to Cart"
6. **View Cart**: `/cart`
7. **Checkout**: `/checkout`
8. **View Orders**: `/account`

### Admin Flow Test
1. **Login as Admin**: `/login`
2. **Access Dashboard**: `/admin`
3. **View Statistics**: Dashboard shows orders and revenue
4. **Manage Orders**: View and update order status
5. **Manage Users**: View all registered users

## 🐛 Common Issues & Solutions

### Issue: MongoDB Connection Failed
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify MongoDB is installed: `mongo --version`

### Issue: Port 5000 Already in Use
**Solution (Windows):**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution (Mac/Linux):**
```bash
lsof -i :5000
kill -9 <PID>
```

### Issue: npm install fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: CORS Error in Browser
**Solution:**
- Check API URL in frontend .env.local
- Restart both servers
- Clear browser cache (Ctrl+Shift+Del)

### Issue: Token Expired
**Solution:**
- Logout and login again
- Clear localStorage in browser console: `localStorage.clear()`

## 📦 Building for Production

### Backend Production Build
```bash
cd backend

# Update .env
NODE_ENV=production
JWT_SECRET=your-strong-random-secret-key

# Install production dependencies
npm install --production

# Start
npm start
```

### Frontend Production Build
```bash
cd frontend

# Build optimized production bundle
npm run build

# Output: frontend/build/

# Serve locally to test (optional)
npm install -g serve
serve -s build
```

## 🌐 Deployment

### Backend Deployment (Heroku)
```bash
cd backend

# Install Heroku CLI
# Create Heroku app
heroku create abayas-by-assel-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_url
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend

# Vercel
npm install -g vercel
vercel

# Update REACT_APP_API_URL to production API URL
```

## 📚 API Reference

### GET /api/health
Health check endpoint
```bash
curl http://localhost:5000/api/health
```

### POST /api/auth/register
Register new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }'
```

### POST /api/auth/login
Login user
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### GET /api/products
Get all products with filters
```bash
curl "http://localhost:5000/api/products?category=traditional&minPrice=50&maxPrice=150"
```

### GET /api/products/:id
Get product details
```bash
curl http://localhost:5000/api/products/[product-id]
```

## 🔐 Environment Variables Reference

**Backend (.env)**
| Variable | Default | Description |
|----------|---------|-------------|
| MONGODB_URI | - | MongoDB connection string |
| JWT_SECRET | - | Secret key for JWT tokens (min 32 chars) |
| JWT_EXPIRE | 30d | Token expiration time |
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment (development/production) |

**Frontend (.env.local)**
| Variable | Default | Description |
|----------|---------|-------------|
| REACT_APP_API_URL | http://localhost:5000/api | Backend API URL |

## 📞 Support & Debugging

### Enable Debug Logging
**Backend:**
```bash
# Add to server.js
console.log('Request:', req.method, req.path);
```

**Frontend:**
```bash
# Browser DevTools
localStorage.setItem('debug', '*');
```

### Check Server Status
```bash
curl -i http://localhost:5000/api/health
```

### Database Inspection
```bash
# MongoDB CLI
mongo
use abayas-by-assel
db.users.find()
db.products.find()
db.orders.find()
```

## ✅ Checklist for Complete Setup

- [ ] Node.js and npm installed
- [ ] MongoDB installed/accessible
- [ ] Backend dependencies installed
- [ ] Backend .env file created and configured
- [ ] Backend server running (port 5000)
- [ ] Frontend dependencies installed
- [ ] Frontend server running (port 3000)
- [ ] Can access http://localhost:3000
- [ ] Can register new user
- [ ] Can login
- [ ] Can view products
- [ ] Can add items to cart
- [ ] Admin user created
- [ ] Can access admin dashboard

---

Need help? Check the main README.md for more information!
