const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const { connectDB } = require('./config/db');
const { securityHeaders, getAllowedOrigins } = require('./middleware/securityHeaders');
const seedData = require('./data/seeder');

// Import Route Handlers
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const adminRoutes = require('./routes/adminRoutes');
const sellerRoutes = require('./routes/sellerRoutes');
const deliveryRoutes = require('./routes/deliveryRoutes');
const supportRoutes = require('./routes/supportRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database & auto-seed if required
connectDB().then(() => {
  seedData();
});

// Middleware
const allowedOrigins = getAllowedOrigins();
app.use(securityHeaders);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error(`Origin ${origin} blocked by CORS policy`));
  },
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(morgan('dev'));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'ShopSphere E-Commerce API',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Demo Credentials Route for quick access
app.get('/api/demo-accounts', (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ success: false, message: 'Demo credentials are disabled in production.' });
  }
  res.json({
    success: true,
    accounts: [
      { role: 'admin', email: 'admin@shopsphere.com', password: 'admin123', label: 'Admin (Full Operations)' },
      { role: 'seller', email: 'seller@shopsphere.com', password: 'seller123', label: 'Seller (Merchant Hub)' },
      { role: 'customer', email: 'customer@shopsphere.com', password: 'customer123', label: 'Customer (Shopper)' },
      { role: 'delivery', email: 'delivery@shopsphere.com', password: 'delivery123', label: 'Delivery Staff (Logistics)' }
    ]
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/seller', sellerRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/api/support', supportRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[ServerError]', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 ShopSphere REST API Server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
