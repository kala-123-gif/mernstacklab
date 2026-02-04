const mongoose = require('mongoose');

// Format: mongodb://IP_ADDRESS:PORT/DATABASE_NAME
const MONGO_URI = 'mongodb://127.0.0.1:27017/ONLINE';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Successfully connected to Local MongoDB');
  } catch (error) {
    console.error('Connection failed:', error.message);
    process.exit(1); // Stop the app if connection fails
  }
};

module.exports = connectDB;
