// Import mongoose library
const mongoose = require('mongoose')

// Function to connect to MongoDB
const connectDB = (url) => {
  // mongoose.connect() returns a promise
  // url is your MongoDB connection string
  return mongoose.connect(url)

}

// Export connectDB function so it can be used in app.js
module.exports = connectDB
