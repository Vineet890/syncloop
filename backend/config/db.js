const mongoose = require('mongoose');

const connectDB = () => {
    if (process.env.NODE_ENV !== 'test') {
        mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
          .then(() => console.log('Successfully connected to MongoDB Cloud!'))
          .catch(err => console.error('MongoDB connection unavailable:', err.name, 'code:', typeof err.code === 'number' ? err.code : 'unknown', 'authentication failure:', err.code === 18 || /authentication failed|bad auth/i.test(err.message || '')));
    }
};

module.exports = connectDB;

