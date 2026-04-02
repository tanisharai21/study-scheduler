// Redirect if not logged in
document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn !== 'true') {
        window.location.href = "login.html";
        return;
    }

    // your existing initialization
    loadTasksFromLocalStorage();
    renderTasks();
    updateProgress();
    setMinDate();
    setupEventListeners();
});

// ===================================
// GLOBAL VARIABLES
// ===================================
let tasks = [];
let editingTaskId = null;
let currentFilter = 'all';

// ===================================
// DOM ELEMENTS
// ===================================
const taskForm = document.getElementById('taskForm');
const taskNameInput = document.getElementById('taskName');
const taskDateInput = document.getElementById('taskDate');
const taskTimeInput = document.getElementById('taskTime');
const taskPriorityInput = document.getElementById('taskPriority');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const progressText = document.getElementById('progressText');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromLocalStorage();
    renderTasks();
    updateProgress();
    setMinDate();
    setupEventListeners();
});

// ===================================
// EVENT LISTENERS SETUP
// ===================================
function setupEventListeners() {
    // Form submission
    taskForm.addEventListener('submit', handleFormSubmit);
    
    // Cancel button
    cancelBtn.addEventListener('click', cancelEdit);
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
}

// ===================================
// SET MINIMUM DATE TO TODAY
// ===================================
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    taskDateInput.setAttribute('min', today);
}

// ===================================
// FORM SUBMISSION HANDLER
// ===================================
function handleFormSubmit(e) {
    e.preventDefault();
    
    const taskData = {
        id: editingTaskId || generateId(),
        name: taskNameInput.value.trim(),
        date: taskDateInput.value,
        time: taskTimeInput.value,
        priority: taskPriorityInput.value,
        completed: false,
        createdAt: editingTaskId ? getTaskById(editingTaskId).createdAt : Date.now()
    };
    
    if (editingTaskId) {
        updateTask(taskData);
    } else {
        addTask(taskData);
    }
    
    resetForm();
    renderTasks();
    updateProgress();
}

// ===================================
// ADD NEW TASK
// ===================================
function addTask(taskData) {
    tasks.push(taskData);
    saveTasksToLocalStorage();
}

// ===================================
// UPDATE EXISTING TASK
// ===================================
function updateTask(taskData) {
    const index = tasks.findIndex(task => task.id === editingTaskId);
    if (index !== -1) {
        // Preserve completed status
        taskData.completed = tasks[index].completed;
        tasks[index] = taskData;
        saveTasksToLocalStorage();
        editingTaskId = null;
    }
}

// ===================================
// EDIT TASK
// ===================================
function editTask(id) {
    const task = getTaskById(id);
    if (!task) return;
    
    editingTaskId = id;
    
    // Populate form
    taskNameInput.value = task.name;
    taskDateInput.value = task.date;
    taskTimeInput.value = task.time;
    taskPriorityInput.value = task.priority;
    
    // Update UI
    formTitle.textContent = 'Edit Task';
    submitBtn.textContent = 'Update Task';
    cancelBtn.style.display = 'block';
    
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================
// DELETE TASK
// ===================================
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasksToLocalStorage();
        renderTasks();
        updateProgress();
    }
}

// ===================================
// TOGGLE TASK COMPLETION
// ===================================
function toggleComplete(id) {
    const task = getTaskById(id);
    if (task) {
        task.completed = !task.completed;
        saveTasksToLocalStorage();
        renderTasks();
        updateProgress();
    }
}

// ===================================
// CANCEL EDIT MODE
// ===================================
function cancelEdit() {
    editingTaskId = null;
    resetForm();
}

// ===================================
// RESET FORM
// ===================================
function resetForm() {
    taskForm.reset();
    formTitle.textContent = 'Add New Task';
    submitBtn.textContent = 'Add Task';
    cancelBtn.style.display = 'none';
    editingTaskId = null;
}

// ===================================
// RENDER TASKS
// ===================================
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    // Sort tasks: pending first, then by date and time
    const sortedTasks = sortTasks(filteredTasks);
    
    // Render task cards
    tasksList.innerHTML = sortedTasks.map(task => createTaskCard(task)).join('');
}

// ===================================
// GET FILTERED TASKS
// ===================================
function getFilteredTasks() {
    switch(currentFilter) {
        case 'pending':
            return tasks.filter(task => !task.completed);
        case 'completed':
            return tasks.filter(task => task.completed);
        default:
            return tasks;
    }
}

// ===================================
// SORT TASKS
// ===================================
function sortTasks(tasksToSort) {
    return [...tasksToSort].sort((a, b) => {
        // Completed tasks go to bottom
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        
        // Sort by date and time
        const dateTimeA = new Date(`${a.date}T${a.time}`);
        const dateTimeB = new Date(`${b.date}T${b.time}`);
        return dateTimeA - dateTimeB;
    });
}

// ===================================
// CREATE TASK CARD HTML
// ===================================
function createTaskCard(task) {
    const priorityEmoji = {
        high: '🔴',
        medium: '🟡',
        low: '🟢'
    };
    
    const completedClass = task.completed ? 'completed' : '';
    const completeButtonText = task.completed ? '✓ Completed' : 'Mark Complete';
    
    return `
        <div class="task-card priority-${task.priority} ${completedClass}">
            <div class="task-header">
                <div class="task-name">${escapeHtml(task.name)}</div>
                <div class="priority-badge ${task.priority}">
                    ${priorityEmoji[task.priority]} ${task.priority}
                </div>
            </div>
            
            <div class="task-details">
                <div class="task-detail">
                    📅 ${formatDate(task.date)}
                </div>
                <div class="task-detail">
                    🕐 ${formatTime(task.time)}
                </div>
            </div>
            
            <div class="task-actions">
                <button 
                    class="btn btn-complete" 
                    onclick="toggleComplete('${task.id}')"
                    ${task.completed ? 'disabled' : ''}
                >
                    ${completeButtonText}
                </button>
                <button 
                    class="btn btn-edit" 
                    onclick="editTask('${task.id}')"
                    ${task.completed ? 'disabled' : ''}
                >
                    ✏️ Edit
                </button>
                <button 
                    class="btn btn-delete" 
                    onclick="deleteTask('${task.id}')"
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    `;
}

// ===================================
// UPDATE PROGRESS INDICATOR
// ===================================
function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    
    progressText.textContent = `${completedTasks} of ${totalTasks} tasks completed`;
    progressPercent.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;
}

// ===================================
// FILTER HANDLER
// ===================================
function handleFilterClick(e) {
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update filter and render
    currentFilter = e.target.dataset.filter;
    renderTasks();
}

// ===================================
// LOCAL STORAGE FUNCTIONS
// ===================================
function saveTasksToLocalStorage() {
    try {
        localStorage.setItem('studySchedulerTasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadTasksFromLocalStorage() {
    try {
        const storedTasks = localStorage.getItem('studySchedulerTasks');
        tasks = storedTasks ? JSON.parse(storedTasks) : [];
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        tasks = [];
    }
}

// ===================================
// HELPER FUNCTIONS
// ===================================

/**
 * Generate unique ID for tasks
 */
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

/**
 * Get task by ID
 */
function getTaskById(id) {
    return tasks.find(task => task.id === id);
}

/**
 * Format date to readable string
 */
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Format time to 12-hour format
 */
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================================
// EXPORT FUNCTIONS (for debugging)
// ===================================
// Make functions available globally for onclick handlers
window.editTask = editTask;
window.deleteTask = deleteTask;
window.toggleComplete = toggleComplete;

//log out
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');

    // Redirect back to login page
    window.location.href = "login.html";
});
