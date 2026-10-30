const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const donorRoutes = require('./routes/donorRoutes');
const Donor = require('./models/Donor');
const { sampleDonors } = require('./controllers/donorController');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Database
connectDB().then(async () => {
  // Check if donors collection is empty; if so, auto-populate sample donors
  try {
    const count = await Donor.countDocuments();
    if (count === 0) {
      await Donor.insertMany(sampleDonors);
      console.log(`[Seed] Initialized database with ${sampleDonors.length} sample blood donors.`);
    } else {
      console.log(`[Database] Connected with ${count} existing donors.`);
    }
  } catch (seedErr) {
    console.warn(`[Seed] Notice: Could not auto-seed donors: ${seedErr.message}`);
  }
}).catch((err) => {
  console.error('[Database] MongoDB connection failed:', err.message);
});

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger for API calls
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LifeDrop Blood Donation API is online and healthy.',
    version: '1.0.0',
    documentation: {
      getAllDonors: 'GET /api/donors',
      getDonorStats: 'GET /api/donors/stats',
      getDonorById: 'GET /api/donors/:id',
      registerDonor: 'POST /api/donors',
      updateDonor: 'PUT /api/donors/:id',
      toggleAvailability: 'PATCH /api/donors/:id/availability',
      deleteDonor: 'DELETE /api/donors/:id',
      seedDonors: 'POST /api/donors/seed'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Routes
app.use('/api/donors', donorRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Resource not found at ${req.originalUrl}`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🩸 LifeDrop Blood Donation Server Running`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🚀 API Base: http://localhost:${PORT}/api/donors`);
  console.log(`===============================================`);
});
