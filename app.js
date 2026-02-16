// Import the Express library
// 🧒 Explain: Express helps us create a web server easily
const express = require('express')

// Create an instance of Express
// 🧒 Explain: This is our app, the thing that will listen to requests
const app = express()

// Import task routes
// 🧒 Explain: These are all the routes for managing tasks (create, read, update, delete)
const tasks = require('./routes/tasks')

// Import database connection function
// 🧒 Explain: This is how we connect to MongoDB
const connectDB = require('./db/connect')

// Load environment variables from .env file
// 🧒 Explain: Keeps secrets like database password and port safe
require('dotenv').config()

// Import 404 middleware
// 🧒 Explain: This runs when someone visits a route that doesn't exist
const notFound = require('./middleware/not-found')

// Import error handler middleware
// 🧒 Explain: This handles all errors and sends a clean message to the frontend
const errorHandlerMiddleware = require('./middleware/error-handler')

// -----------------------------
// MIDDLEWARE
// -----------------------------

// Serve static files from "public" folder
// 🧒 Explain: Lets us serve HTML, CSS, JS files like index.html, main.css, browser-app.js
app.use(express.static('./public'))

// Parse incoming JSON data in request body
// 🧒 Explain: Lets us read JSON sent from frontend (like { "name": "Wash dishes" })
app.use(express.json())

// -----------------------------
// ROUTES
// -----------------------------

// Use task routes starting with /api/v1/tasks
// 🧒 Explain: Any request to /api/v1/tasks/... will use the tasks routes
app.use('/api/v1/tasks', tasks)

// -----------------------------
// MIDDLEWARE
// -----------------------------

// Handle 404 Not Found
// 🧒 Explain: If route does not exist, show a nice 404 message
app.use(notFound)

// Handle all other errors
// 🧒 Explain: Any error thrown anywhere will be caught here and sent nicely
app.use(errorHandlerMiddleware)

// -----------------------------
// START SERVER
// -----------------------------

// Get port from environment or use 5000
// 🧒 Explain: This is the number our server listens on
const port = process.env.PORT || 5000

// Function to start the server
// 🧒 Explain: First we connect to the database, then start listening for requests
const start = async () => {
  try {
    // Connect to MongoDB using the URI from .env
    // 🧒 Explain: The app won't run if the database doesn't connect
    await connectDB(process.env.MONGO_URI)

    // Start server after successful DB connection
    // 🧒 Explain: Now the server is ready to handle requests
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    )
  } catch (error) {
    // 🧒 Explain: If DB connection fails, show error in console
    console.log(error)
  }
}

// Call the start function to run everything
start()
