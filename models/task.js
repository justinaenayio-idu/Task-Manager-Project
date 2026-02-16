// Import mongoose library
// 🧒 Explain: This lets us talk to MongoDB like a smart database friend
const mongoose = require('mongoose')

// Create a Task schema (blueprint for our tasks in DB)
const TaskSchema = new mongoose.Schema(
  {
    // Task name
    name: {
      type: String, // 🧒 Explain: The name must be text

      required: [true, 'must provide name'], // 🧒 Explain: You cannot leave it empty, if you do it throws this message

      trim: true, // 🧒 Explain: Remove spaces at the start/end automatically

      maxlength: [20, 'name can not be more than 20 characters'], // 🧒 Explain: Max 20 letters allowed
    },

    // Task completed status
    completed: {
      type: Boolean, // 🧒 Explain: true or false
      
      default: false, // 🧒 Explain: By default, new task is not completed
    },
  },
  {
    timestamps: true, // 🧒 Explain: Automatically track when task is created and updated
  }
)

// Export the Task model
// 🧒 Explain: This lets other files use the Task blueprint to talk to the database
module.exports = mongoose.model('Task', TaskSchema)
