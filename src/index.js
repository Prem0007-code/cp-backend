

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const afterRegistrationsRouter = require('./routes/afterRegistrations');
const submissionsRouter = require('./routes/submissions');

const app = express();

// Middleware
app.use(cors({ origin: '*', methods: ['GET','POST'], allowedHeaders: ['Content-Type','x-admin-token'] }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/after-registrations', afterRegistrationsRouter);
app.use('/api/submissions', submissionsRouter);

// Start server (Render needs app.listen)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
