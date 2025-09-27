const mongoose = require('mongoose');

let isConnected; // track connection across requests

async function connectDB() {
  if (isConnected) {
    console.log('✅ MongoDB already connected');
    return;
  }

  const uri = process.env.CLOUD_URI;
  mongoose.set('strictQuery', true);

  try {
    const conn = await mongoose.connect(uri);
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    throw error;
  }
}

module.exports = connectDB;
