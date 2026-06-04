const express = require('express');
const cors = require('cors');
require('dotenv').config();
const weatherRoutes =
require("./routes/weatherRoutes");

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const tripRoutes = require('./routes/tripRoutes');
const discoveryRoutes = require('./routes/discoveryRoutes');

// Initialize app
const app = express();

// Connect to MongoDB
connectDB();

app.use(
 "/api/hotels",
 require("./routes/hotelRoutes")
);

// Global Middlewares
app.use(cors());
app.use(express.json());

// Log incoming requests for debugging
app.use((req, res, next) => {
  console.log(`[Request] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/discovery', discoveryRoutes);

const hotelRoutes = require("./routes/hotelRoutes");

app.use("/api/hotels", hotelRoutes);
app.use("/api/weather", weatherRoutes);
// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'SoloTravel AI API is fully operational' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(`[Express Error Handler] ${err.stack}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] SoloTravel AI server is running on port ${PORT}`);
});
