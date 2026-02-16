// Bring in Express (the tool that helps us build web servers)
const express = require('express')

// Create a special mini app called a "router"
// This helps us organize routes separately from the main server file
const router = express.Router()

// Import functions from the controller file
// These functions contain the actual logic for handling tasks
const {
  getAllTasks,   // Function to get all tasks from database
  createTask,    // Function to create a new task
  getTask,       // Function to get one single task
  updateTask,    // Function to update a task
  deleteTask,    // Function to delete a task
  editTask,      // (Imported but not used here)
} = require('../controllers/tasks')


// ---------------- ROUTES ----------------

// When someone visits "/" (which becomes /api/v1/tasks)
// If they use GET → run getAllTasks
// If they use POST → run createTask
router.route('/')
  .get(getAllTasks)    // GET request → fetch all tasks
  .post(createTask)    // POST request → create new task


// When someone visits "/:id"
// :id means a dynamic value (like 12345)
// If GET → get one task
// If PATCH → update task
// If DELETE → delete task
router.route('/:id')
  .get(getTask)        // GET request → fetch one task
  .patch(updateTask)   // PATCH request → update task
  .delete(deleteTask)  // DELETE request → delete task


// Export this router so the main app can use it
module.exports = router
