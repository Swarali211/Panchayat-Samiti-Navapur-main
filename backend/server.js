require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const schemesRouter = require('./routes/schemes');

const app = express();

// Connect to MongoDB Atlas
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/schemes', schemesRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Panchayat Navapur API is running.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
