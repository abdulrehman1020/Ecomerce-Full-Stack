import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database';
import productRoutes from './routes/productRoutes';
import authRoutes from './routes/authRoutes';

// Load environment variables
dotenv.config();

// Initialize express app
const app: Application = express();

// Connect to database
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Health check route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   GET    /api/products      - Get all products`);
  console.log(`   GET    /api/products/:id  - Get product by ID`);
  console.log(`   POST   /api/products      - Create product (Admin)`);
  console.log(`   PUT    /api/products/:id  - Update product (Admin)`);
  console.log(`   DELETE /api/products/:id  - Delete product (Admin)`);
  console.log(`   POST   /api/auth/login    - User login`);
  console.log(`   GET    /api/auth/me       - Get current user`);
  console.log(`   GET    /api/health        - Health check\n`);
});

export default app;
