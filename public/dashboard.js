// Select DOM elements for statistics display
const totalEl = document.getElementById('total')
const completedEl = document.getElementById('completed')
const pendingEl = document.getElementById('pending')

// Main function to load dashboard data
const loadDashboard = async () => {

  // Fetch all tasks from backend
  const { data } = await axios.get('/api/v1/tasks')
  const tasks = data.tasks

  // Calculate statistics
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const pending = total - completed

  // Update DOM with numbers
  totalEl.textContent = total
  completedEl.textContent = completed
  pendingEl.textContent = pending

  // Get canvas context
  const ctx = document.getElementById('taskChart').getContext('2d')

  // Create pie chart using Chart.js
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Completed', 'Pending'],
      datasets: [{
        data: [completed, pending],
        backgroundColor: ['#4caf50', '#f44336']
      }]
    }
  })
}

// Execute function when page loads
loadDashboard()
