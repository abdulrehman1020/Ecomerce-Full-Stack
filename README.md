# Mini E-Commerce Module

A full-stack e-commerce application built with **Next.js**, **Express.js (TypeScript)**, and **MongoDB**.

![Project Screenshot](./screenshots/product-listing.png)

## 🚀 Features

### Frontend (Next.js + React)
- ✅ Product Listing Page with grid layout (3 products per row on desktop)
- ✅ Product Detail Modal with full product information
- ✅ Login Page with authentication
- ✅ Add Product Form (Admin only - RBAC implemented)
- ✅ Responsive design with Tailwind CSS
- ✅ Primary color: #39B54A (green) for buttons

### Backend (Node.js + Express + TypeScript)
- ✅ RESTful API endpoints
- ✅ MongoDB database integration
- ✅ JWT authentication
- ✅ Role-based access control (Admin/Customer)
- ✅ Input validation
- ✅ Error handling

### Database (MongoDB)
- ✅ Products collection (6 sample products)
- ✅ Users collection with roles
- ✅ CRUD operations

## 📁 Project Structure

```
ecommerce-project/
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # App router pages
│   │   │   ├── page.tsx     # Product listing (home)
│   │   │   ├── login/       # Login page
│   │   │   └── layout.tsx   # Root layout
│   │   ├── components/      # React components
│   │   │   ├── Header.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductModal.tsx
│   │   │   └── AddProductForm.tsx
│   │   ├── context/         # React context
│   │   │   └── AuthContext.tsx
│   │   ├── services/        # API services
│   │   │   └── api.ts
│   │   └── types/           # TypeScript types
│   │       └── index.ts
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                  # Express.js backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   │   ├── productController.ts
│   │   │   └── authController.ts
│   │   ├── routes/          # API routes
│   │   │   ├── productRoutes.ts
│   │   │   └── authRoutes.ts
│   │   ├── models/          # Mongoose models
│   │   │   ├── productModel.ts
│   │   │   └── userModel.ts
│   │   ├── middleware/      # Custom middleware
│   │   │   └── authMiddleware.ts
│   │   ├── config/          # Configuration
│   │   │   └── database.ts
│   │   ├── seed.ts          # Database seeder
│   │   └── server.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB with Mongoose |
| Authentication | JWT (JSON Web Tokens) |
| HTTP Client | Axios |

## 📋 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/products` | Get all products | No |
| GET | `/api/products/:id` | Get product by ID | No |
| POST | `/api/products` | Create new product | Yes (Admin) |
| PUT | `/api/products/:id` | Update product | Yes (Admin) |
| DELETE | `/api/products/:id` | Delete product | Yes (Admin) |
| POST | `/api/auth/login` | User login | No |
| GET | `/api/auth/me` | Get current user | Yes |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas connection string)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ecommerce-project
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/ecommerce

# Seed the database with sample data
npm run dev
# In another terminal:
npx ts-node src/seed.ts

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🔐 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| Customer | customer@example.com | customer123 |

**Admin users** can see and use the "Add Product" button.
**Customer users** can only view products.

## 🌍 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📱 Screenshots

### Product Listing Page
- Grid layout with 3 products per row
- Product cards with image, name, price, and "View Details" button
- "Add Product" button visible only for Admin users

### Product Detail Modal
- Large product image
- Product name and description
- Price and availability status
- "Add to Cart" and "Close" buttons

### Login Page
- Centered login form
- Email and password fields
- Test credentials displayed for convenience

## 🏗️ Architecture Decisions

1. **Next.js App Router**: Using the latest App Router for better performance and SEO capabilities.

2. **TypeScript**: Full TypeScript implementation for type safety and better developer experience.

3. **Context API**: Used for authentication state management instead of Redux for simplicity.

4. **JWT Authentication**: Stateless authentication with tokens stored in localStorage.

5. **MongoDB**: NoSQL database chosen for flexibility with product data structure.

6. **Tailwind CSS**: Utility-first CSS framework for rapid UI development.

7. **Role-Based Access Control**: Simple admin/customer roles implemented for the Add Product feature.

## 🧪 Running Tests (Optional)

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 Notes

- Mock authentication is implemented with hardcoded users
- Product images are loaded from Unsplash (fallback to placeholder if unavailable)
- The UI is designed to be clean and functional with the specified primary color (#39B54A)
- CORS is configured to allow requests from the frontend

## 👨‍💻 Author

Created as part of a Full-Stack Developer Assignment.

## 📄 License

This project is for demonstration purposes.
