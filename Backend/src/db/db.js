const mongoose = require('mongoose')

const MONGODB_URL = process.env.MONGODB_URL;

async function connectDB() {
    await mongoose.connect(MONGODB_URL);
    console.log('Database Connected')
}

module.exports = connectDB;