// Create a function called notFound
// It takes request (req) and response (res) objects
const notFound = (req, res) => 

  // Send HTTP 404 status and a message
  res.status(404).send('Route does not exist')

// Export it so app.js can use it
module.exports = notFound
