// Select the HTML element that holds all tasks
const tasksDOM = document.querySelector('.tasks')

// Select the loading text element
const loadingDOM = document.querySelector('.loading-text')

// Select the form element
const formDOM = document.querySelector('.task-form')

// Select the input field where user types task name
const taskInputDOM = document.querySelector('.task-input')

// Select the alert message element
const formAlertDOM = document.querySelector('.form-alert')


// Function to fetch and display tasks
const showTasks = async () => {
  // Make loading text visible
  loadingDOM.style.visibility = 'visible'

  try {
    // Send GET request to backend to fetch tasks
    const {
      data: { tasks }, // Extract tasks array from response
    } = await axios.get('/api/v1/tasks')

    // If no tasks exist
    if (tasks.length < 1) {
      // Show empty message
      tasksDOM.innerHTML = '<h5 class="empty-list">No tasks in your list</h5>'
      loadingDOM.style.visibility = 'hidden'
      return
    }

    // Loop through tasks and turn each into HTML
    const allTasks = tasks
      .map((task) => {
        // Destructure properties from task object
        const { completed, _id: taskID, name } = task

        // Return HTML template for each task
        return `<div class="single-task ${completed && 'task-completed'}">
<h5><span><i class="far fa-check-circle"></i></span>${name}</h5>
<div class="task-links">

<!-- edit link -->
<a href="task.html?id=${taskID}"  class="edit-link">
<i class="fas fa-edit"></i>
</a>

<!-- delete button -->
<button type="button" class="delete-btn" data-id="${taskID}">
<i class="fas fa-trash"></i>
</button>

</div>
</div>`
      })
      .join('') // Join all task HTML into one string

    // Insert all tasks into the page
    tasksDOM.innerHTML = allTasks

  } catch (error) {
    // If API fails, show error message
    tasksDOM.innerHTML =
      '<h5 class="empty-list">There was an error, please try later....</h5>'
  }

  // Hide loading text
  loadingDOM.style.visibility = 'hidden'
}

// Call the function immediately when page loads
showTasks()



// ---------------- DELETE TASK ----------------

// Listen for clicks inside tasks container
tasksDOM.addEventListener('click', async (e) => {

  const el = e.target // The clicked element

  // Check if delete button was clicked
  if (el.parentElement.classList.contains('delete-btn')) {

    loadingDOM.style.visibility = 'visible'

    // Get task ID from data-id attribute
    const id = el.parentElement.dataset.id

    try {
      // Send DELETE request to backend
      await axios.delete(`/api/v1/tasks/${id}`)

      // Refresh task list
      showTasks()

    } catch (error) {
      console.log(error)
    }
  }

  loadingDOM.style.visibility = 'hidden'
})



// ---------------- CREATE TASK ----------------

// Listen for form submission
formDOM.addEventListener('submit', async (e) => {

  e.preventDefault() // Stop page from refreshing

  const name = taskInputDOM.value // Get user input

  try {
    // Send POST request to backend
    await axios.post('/api/v1/tasks', { name })

    showTasks() // Refresh task list

    taskInputDOM.value = '' // Clear input field

    // Show success alert
    formAlertDOM.style.display = 'block'
    formAlertDOM.textContent = `success, task added`
    formAlertDOM.classList.add('text-success')

  } catch (error) {

    // Show error alert
    formAlertDOM.style.display = 'block'
    formAlertDOM.innerHTML = `error, please try again`
  }

  // Hide alert after 3 seconds
  setTimeout(() => {
    formAlertDOM.style.display = 'none'
    formAlertDOM.classList.remove('text-success')
  }, 3000)
})
