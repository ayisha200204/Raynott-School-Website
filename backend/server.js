const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Define a simple root route for testing
app.get('/', (req, res) => {
  res.send('Raynott Backend API is running...');
});

// API Routes
// I will add the specific routes for admissions, careers, etc., in the next steps.
const admissionRoutes = require('./routes/admissionRoutes');
app.use('/api/admissions', admissionRoutes);

const careerRoutes = require('./routes/careerRoutes');
app.use('/api/careers', careerRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});