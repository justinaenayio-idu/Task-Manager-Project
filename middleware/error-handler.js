// Import CustomAPIError class from custom-error file
const { CustomAPIError } = require('../errors/custom-error')

// Create error-handling middleware
// Notice it has 4 parameters (err, req, res, next)
// That’s how Express knows it's an error middleware
const errorHandlerMiddleware = (err, req, res, next) => {

  // Check if the error is a CustomAPIError
  if (err instanceof CustomAPIError) {

    // Send custom status code and custom message
    return res
      .status(err.statusCode)
      .json({ msg: err.message })
  }

  // If error is not custom, send generic 500 error
  return res
    .status(500)
    .json({ msg: 'Something went wrong, please try again' })
}

// Export middleware so app.js can use it
module.exports = errorHandlerMiddleware
