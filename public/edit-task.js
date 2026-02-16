// Select element that displays task ID
const taskIDDOM = document.querySelector('.task-edit-id')

// Select input field for editing task name
const taskNameDOM = document.querySelector('.task-edit-name')

// Select checkbox for completed status
const taskCompletedDOM = document.querySelector('.task-edit-completed')

// Select the entire edit form
const editFormDOM = document.querySelector('.single-task-form')

// Select the edit button
const editBtnDOM = document.querySelector('.task-edit-btn')

// Select alert message element
const formAlertDOM = document.querySelector('.form-alert')

// Get everything after ? in the URL
const params = window.location.search

// Extract the "id" value from the URL
const id = new URLSearchParams(params).get('id')

// Temporary variable to store old name (in case update fails)
let tempName


// Function to fetch and display single task
const showTask = async () => {
  try {
    // Send GET request to backend for one task
    const {
      data: { task },
    } = await axios.get(`/api/v1/tasks/${id}`)

    // Extract values from returned task
    const { _id: taskID, completed, name } = task

    // Display task ID
    taskIDDOM.textContent = taskID

    // Fill input with task name
    taskNameDOM.value = name

    // Save original name
    tempName = name

    // If task is completed, check the checkbox
    if (completed) {
      taskCompletedDOM.checked = true
    }

  } catch (error) {
    console.log(error)
  }
}

// Run function when page loads
showTask()



// Listen for form submission
editFormDOM.addEventListener('submit', async (e) => {

  // Change button text to show loading state
  editBtnDOM.textContent = 'Loading...'

  // Stop page refresh
  e.preventDefault()

  try {
    // Get updated values from form
    const taskName = taskNameDOM.value
    const taskCompleted = taskCompletedDOM.checked

    // Send PATCH request to update task
    const {
      data: { task },
    } = await axios.patch(`/api/v1/tasks/${id}`, {
      name: taskName,
      completed: taskCompleted,
    })

    // Extract updated task data
    const { _id: taskID, completed, name } = task

    // Update UI with new values
    taskIDDOM.textContent = taskID
    taskNameDOM.value = name
    tempName = name

    if (completed) {
      taskCompletedDOM.checked = true
    }

    // Show success message
    formAlertDOM.style.display = 'block'
    formAlertDOM.textContent = `success, edited task`
    formAlertDOM.classList.add('text-success')

  } catch (error) {

    console.error(error)

    // If error, restore old task name
    taskNameDOM.value = tempName

    // Show error message
    formAlertDOM.style.display = 'block'
    formAlertDOM.innerHTML = `error, please try again`
  }

  // Reset button text
  editBtnDOM.textContent = 'Edit'

  // Hide alert after 3 seconds
  setTimeout(() => {
    formAlertDOM.style.display = 'none'
    formAlertDOM.classList.remove('text-success')
  }, 3000)
})
