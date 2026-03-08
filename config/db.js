const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB connection options (removed deprecated options)
    const options = {};
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database Name: ${conn.connection.name}`);
    
    // Connection event listeners
    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected to MongoDB');
    });
    
    mongoose.connection.on('error', (err) => {
      console.error('Mongoose connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('Mongoose disconnected from MongoDB');
    });
    
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    console.error('💡 Make sure MongoDB is running on your system');
    console.error('💡 Check your MONGODB_URI in .env file');
    console.error('⚠️  Server will continue without database connection');
    console.error('⚠️  Database features will not work until MongoDB is connected');
    // Don't exit - allow server to run without DB for testing
  }
};

module.exports = connectDB;
