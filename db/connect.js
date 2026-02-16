// Import mongoose library
const mongoose = require('mongoose')

// Function to connect to MongoDB
const connectDB = (url) => {
  // mongoose.connect() returns a promise
  // url is your MongoDB connection string
  return mongoose.connect(url, {
    useNewUrlParser: true,       // Use new MongoDB connection string parser
    useCreateIndex: true,        // Automatically create indexes for unique fields
    useFindAndModify: false,     // Use native findOneAndUpdate() instead of deprecated methods
    useUnifiedTopology: true,    // Use new server discovery and monitoring engine
  })
}

// Export connectDB function so it can be used in app.js
module.exports = connectDB
