const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the URI in the environment.
 * The server still boots even if the initial connection fails,
 * so health checks and static routes work while the DB comes online.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agrilens';
  try {
    await mongoose.connect(uri);
    console.log('[db] MongoDB connected:', mongoose.connection.host);
  } catch (err) {
    console.error('[db] MongoDB connection failed:', err.message);
    console.error('[db] The API will keep running, but DB-backed routes will fail until MongoDB is reachable.');
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('[db] MongoDB disconnected');
  });
}

module.exports = connectDB;
