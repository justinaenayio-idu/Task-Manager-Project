// Get the query parameters from the URL
// Example: task-details.html?id=12345
const params = new URLSearchParams(window.location.search)

// Extract the value of "id"
const id = params.get('id')

// Select DOM elements where task info will be displayed
const taskID = document.getElementById('task-id')
const taskName = document.getElementById('task-name')
const taskStatus = document.getElementById('task-status')
const taskCreated = document.getElementById('task-created')
const taskUpdated = document.getElementById('task-updated')

// Function to fetch task data from backend
const fetchTask = async () => {
  try {
    // Send GET request to backend
    const { data } = await axios.get(`/api/v1/tasks/${id}`)

    // Destructure task object
    const { _id, name, completed, createdAt, updatedAt } = data.task

    // Update DOM with task information
    taskID.textContent = _id
    taskName.textContent = name
    taskStatus.textContent = completed ? 'Completed ✅' : 'Pending ⏳'
    taskCreated.textContent = new Date(createdAt).toLocaleString()
    taskUpdated.textContent = new Date(updatedAt).toLocaleString()

  } catch (error) {
    console.log(error)
  }
}

// Call the function immediately when page loads
fetchTask()
