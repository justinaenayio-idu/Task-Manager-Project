// Create a function called asyncWrapper
// It takes another function (fn) as an argument
const asyncWrapper = (fn) => {

  // Return a new async function
  return async (req, res, next) => {

    try {
      // Try to execute the original function
      await fn(req, res, next)

    } catch (error) {
      // If an error happens, pass it to Express error handler
      next(error)
    }
  }
}

// Export this function so controllers can use it
module.exports = asyncWrapper
