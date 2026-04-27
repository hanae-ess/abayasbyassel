# Quick Start Guide - AbayasByAssel

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js v14+ installed
- MongoDB running (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/abayas-by-assel
JWT_SECRET=your-secret-key-here-min-32-chars
```

Start backend:
```bash
npm run dev
```

✅ Backend running on `http://localhost:5000`

### 2. Frontend Setup

In another terminal:
```bash
cd frontend
npm install
npm start
```

✅ Frontend running on `http://localhost:3000`

### 3. Create Admin Account

1. Register at http://localhost:3000/register
2. Open MongoDB and find your user:
   ```javascript
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { isAdmin: true } }
   )
   ```
3. Go to http://localhost:3000/admin

### 4. Add Sample Products

Use Postman or curl to create products:

```bash
# 1. Get auth token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'

# 2. Create product (replace TOKEN with your token)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "name":"Classic Black Abaya",
    "description":"Elegant black abaya",
    "price":89.99,
    "category":"traditional",
    "images":["https://via.placeholder.com/500"],
    "sizes":["S","M","L","XL"],
    "colors":[{"name":"Black","code":"#000000"}],
    "stock":50,
    "featured":true
  }'
```

## 📋 Key Files

- **Backend**: `backend/server.js` - Main server entry point
- **Frontend**: `frontend/src/App.jsx` - Main React app
- **Database**: MongoDB collections auto-created on first use
- **Config**: `backend/.env` - Environment configuration

## 🔑 Default Admin Account (After Setup)

- Email: (use the email you registered with)
- Password: (use the password you registered with)
- Access: http://localhost:3000/admin

## 📚 Important URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Frontend Home |
| http://localhost:3000/shop | Browse Products |
| http://localhost:3000/admin | Admin Dashboard |
| http://localhost:5000/api | Backend API |
| http://localhost:5000/api/health | API Health Check |

## ⚡ Useful Commands

### Backend
```bash
npm run dev      # Development with nodemon
npm start        # Production
```

### Frontend
```bash
npm start        # Development with hot reload
npm run build    # Production build
npm test         # Run tests
```

## 🛠️ Troubleshooting

**MongoDB not connecting?**
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas - update MONGODB_URI
```

**Port already in use?**
```bash
# Find and kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

**Dependencies issue?**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

## 📖 Learn More

- [Full README](README.md)
- [Detailed Setup Guide](SETUP.md)
- [Features Documentation](FEATURES.md)

## 🎉 Next Steps

1. ✅ Both servers running
2. ✅ Create admin account
3. ✅ Add sample products
4. ✅ Browse store
5. ✅ Make a test purchase
6. ✅ Check admin dashboard

Happy coding! 🚀
