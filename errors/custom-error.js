// Create a new class that extends JavaScript's built-in Error class
class CustomAPIError extends Error {
  // Constructor runs when we create a new instance
  constructor(message, statusCode) {
    super(message) // Calls the parent Error constructor with a message
    this.statusCode = statusCode // Adds a custom property for HTTP status code
  }
}

// Factory function to quickly create new custom errors
const createCustomError = (msg, statusCode) => {
  return new CustomAPIError(msg, statusCode)
}

// Export both the class and the factory function
module.exports = { createCustomError, CustomAPIError }
