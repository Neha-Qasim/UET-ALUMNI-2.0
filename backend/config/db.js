// Connects our Node.js program to the MongoDB database using Mongoose.
const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1); // stop the server, it cannot work without the database
  }
}

module.exports = connectDB;
