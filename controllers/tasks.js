// Import Task model
// 🧒 Explain: Lets us talk to the database for tasks
const Task = require('../models/Task')

// -----------------------------
// GET ALL TASKS
// -----------------------------
const getAllTasks = async (req, res) => {
  // 🧒 Explain: Find all tasks in the database
  const tasks = await Task.find({})

  // 🧒 Explain: Send tasks to frontend
  res.status(200).json({
    success: true, // 🧒 Explain: Operation worked
    tasks,         // 🧒 Explain: Here are all the tasks
  })
}

// -----------------------------
// CREATE NEW TASK
// -----------------------------
const createTask = async (req, res, next) => {
  try {
    // 🧒 Explain: Create new task from JSON sent by frontend
    const task = await Task.create(req.body)

    // 🧒 Explain: Send new task back to frontend
    res.status(201).json({
      success: true,
      task,
    })
  } catch (error) {
    // 🧒 Explain: If something went wrong (like missing name), send to error handler
    next(error)
  }
}

// -----------------------------
// GET SINGLE TASK
// -----------------------------
const getTask = async (req, res, next) => {
  try {
    // 🧒 Explain: Get ID from URL like /tasks/123
    const { id: taskID } = req.params

    // 🧒 Explain: Find task in database
    const task = await Task.findOne({ _id: taskID })

    // 🧒 Explain: If task not found, send 404 error
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `No task with id: ${taskID}`,
      })
    }

    // 🧒 Explain: Send task data to frontend
    res.status(200).json({
      success: true,
      task,
    })
  } catch (error) {
    next(error) // 🧒 Explain: Send error to error handler
  }
}

// -----------------------------
// UPDATE TASK
// -----------------------------
const updateTask = async (req, res, next) => {
  try {
    const { id: taskID } = req.params

    // 🧒 Explain: Update task with data from frontend
    const task = await Task.findOneAndUpdate(
      { _id: taskID }, // 🧒 Explain: Find by ID
      req.body,        // 🧒 Explain: Update with these values
      {
        new: true,          // 🧒 Explain: Return the updated task
        runValidators: true // 🧒 Explain: Make sure the data is valid
      }
    )

    // 🧒 Explain: If task not found, send 404 error
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `No task with id: ${taskID}`,
      })
    }

    // 🧒 Explain: Send updated task back to frontend
    res.status(200).json({
      success: true,
      task,
    })
  } catch (error) {
    next(error) // 🧒 Explain: Send any error to error handler
  }
}

// -----------------------------
// DELETE TASK
// -----------------------------
const deleteTask = async (req, res, next) => {
  try {
    const { id: taskID } = req.params

    // 🧒 Explain: Delete task from database
    const task = await Task.findOneAndDelete({ _id: taskID })

    // 🧒 Explain: If task not found, send 404 error
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `No task with id: ${taskID}`,
      })
    }

    // 🧒 Explain: Task deleted successfully
    res.status(200).json({
      success: true,
      message: 'Task deleted',
    })
  } catch (error) {
    next(error) // 🧒 Explain: Send error to error handler
  }
}

// 🧒 Explain: Export all functions so routes can use them
module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
}
