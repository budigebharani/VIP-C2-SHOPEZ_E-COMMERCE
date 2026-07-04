import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import colors from 'colors';
import cookieParser from 'cookie-parser';

// Import Custom Config & Middleware
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Load Env variables
dotenv.config();

// Connect to MongoDB Database
connectDB();

const app = express();

// Enable Cookie Parser (parses req.cookies for JWT session tokens)
app.use(cookieParser());

// Body Parser Middleware (enables reading JSON payloads in req.body)
app.use(express.json());

// CORS Enablement (allows React client on port 5173 to access APIs)
app.use(cors({
  origin: 'http://localhost:5173', // Grant CORS clearance explicitly to our React client
  credentials: true, // Allow cookies to be sent back and forth between frontend and backend
}));

// HTTP Request logging in Development tier
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Mount Authentication & Resource Routing Controllers
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/orders', orderRoutes);

// Stub Test Endpoint
app.get('/api/v1/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the ShopEZ production-ready REST API API endpoints!',
  });
});

// Mount Custom Global Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold)
);

// Handle unhandled promise rejections (e.g., database connection drops)
process.on('unhandledRejection', (err, promise) => {
  console.log(`Unhandled Rejection Error: ${err.message}`.red);
  // Close server & exit process
  server.close(() => process.exit(1));
});
