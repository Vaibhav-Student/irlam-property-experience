const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db');
const { notFound, errorHandler } = require('./src/middleware/errorMiddleware');
const { uploadDir } = require('./src/middleware/uploadMiddleware');

dotenv.config();
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET must be configured');
if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET.length < 32) {
  throw new Error('Configure a strong JWT_SECRET of at least 32 characters');
}

if (process.env.MONGO_URI) {
  require('mongoose').connection.once('open', () => require('./src/utils/emailAlerts').startReminders());
}
connectDB();

const app = express();

// Security + logging + parsing
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
morgan.token('path', req => req.path);
app.use(morgan(':method :path :status :response-time ms'));
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',').map(origin => origin.trim());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Uploaded property images / floor plans
app.use('/uploads', express.static(uploadDir));

// API health / root
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Irlam Local Property Experience API',
    endpoints: [
      '/api/auth',
      '/api/properties',
      '/api/users',
      '/api/viewings',
      '/api/valuations',
      '/api/enquiries',
      '/api/content',
      '/api/admin',
    ],
  });
});

// Routes
app.use('/api/auth', require('./src/modules/auth/authRoutes'));
app.use('/api/properties', require('./src/modules/properties/propertyRoutes'));
app.use('/api/users', require('./src/modules/users/userRoutes'));
app.use('/api/viewings', require('./src/modules/bookings/viewingRoutes'));
app.use('/api/valuations', require('./src/modules/bookings/valuationRoutes'));
app.use('/api/enquiries', require('./src/modules/bookings/enquiryRoutes'));
app.use('/api/content', require('./src/modules/content/contentRoutes'));
app.use('/api/admin', require('./src/modules/admin/adminRoutes'));

// 404 + central error handling (must be last)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

