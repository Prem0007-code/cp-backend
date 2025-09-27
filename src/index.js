const serverless = require('serverless-http');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('../../config/db');
const afterRegistrationsRouter = require('../../routes/afterRegistrations');
const submissionsRouter = require('../../routes/submissions');

const app = express();

// Middleware
app.use(
  cors({ origin: '*', methods: ['GET', 'POST'], allowedHeaders: ['Content-Type', 'x-admin-token'] })
);
app.use(morgan('dev'));
app.use(express.json());

// Connect to MongoDB (singleton pattern)
connectDB();

// Routes
app.use('/api/after-registrations', afterRegistrationsRouter);
app.use('/api/submissions', submissionsRouter);

// Export for Vercel
module.exports = app;
module.exports.handler = serverless(app);
