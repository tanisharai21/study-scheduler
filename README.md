# 📚 Study Scheduler Web Application

A clean, modern, and fully functional study task scheduler built with vanilla HTML, CSS, and JavaScript. Manage your study tasks efficiently with priority-based color coding, progress tracking, and persistent local storage.

## 📋 Project Description

Study Scheduler is a responsive web application designed to help students organize their study tasks effectively. The application provides an intuitive interface for adding, editing, and tracking study tasks with visual progress indicators and priority-based organization.

## ✨ Features

### Core Functionality
- ✅ **Add Study Tasks** - Create tasks with subject name, date, time, and priority level
- ✏️ **Edit Tasks** - Modify existing tasks before completion
- 🗑️ **Delete Tasks** - Remove tasks you no longer need
- ✓ **Mark as Completed** - Track your progress by marking tasks complete
- 🎯 **Priority Levels** - Color-coded tasks (High 🔴, Medium 🟡, Low 🟢)
- 📊 **Progress Tracking** - Visual progress bar showing completion percentage
- 🔍 **Filter Tasks** - View all, pending, or completed tasks
- 💾 **Persistent Storage** - Tasks saved to localStorage (survives page refresh)

### User Experience
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern UI** - Clean card-based layout with smooth animations
- 🌈 **Color Coding** - Visual distinction for priority levels
- ⚡ **Dynamic Updates** - No page reload required for any action
- 🎯 **Smart Sorting** - Tasks sorted by completion status and date/time
- 🖱️ **Hover Effects** - Interactive feedback on buttons and cards

## 🛠️ Tech Stack

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with Flexbox/Grid
  - CSS Custom Properties (variables)
  - Responsive media queries
  - Smooth animations and transitions
- **Vanilla JavaScript (ES6+)** - No frameworks or libraries
  - DOM manipulation
  - LocalStorage API
  - Event handling
  - Array methods (map, filter, sort)

## 📁 Folder Structure

```
study-scheduler/
│
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # All styling and animations
├── js/
│   └── script.js       # Application logic and functionality
└── README.md           # Project documentation
```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## 💡 Usage Guide

### Adding a Task
1. Fill in the task name/subject (e.g., "Mathematics - Calculus Chapter 5")
2. Select the date and time for the task
3. Choose a priority level (High, Medium, or Low)
4. Click "Add Task"

### Editing a Task
1. Click the "✏️ Edit" button on any pending task
2. Modify the details in the form
3. Click "Update Task" to save changes
4. Click "Cancel" to abort editing

### Managing Tasks
- **Complete**: Click "Mark Complete" to mark a task as done
- **Delete**: Click "🗑️ Delete" to remove a task
- **Filter**: Use filter buttons to view All, Pending, or Completed tasks

### Progress Tracking
- The progress bar updates automatically as you complete tasks
- Shows both percentage and task count (e.g., "3 of 10 tasks completed - 30%")

## 🎨 Design Features

### Color Coding
- **High Priority** - Red background with red border
- **Medium Priority** - Yellow background with yellow border
- **Low Priority** - Green background with green border
- **Completed Tasks** - Reduced opacity with strikethrough text

### Responsive Breakpoints
- **Desktop**: Full layout (> 768px)
- **Tablet**: Adjusted columns (481px - 768px)
- **Mobile**: Stacked layout (≤ 480px)

## 🔒 Data Persistence

All tasks are automatically saved to the browser's localStorage:
- Data persists across browser sessions
- No server or database required
- Tasks remain even after closing the browser
- Data is stored locally on your device


## 📝 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 👨‍💻 Code Structure

### JavaScript Functions
- `addTask()` - Add new task to array
- `editTask()` - Enter edit mode for a task
- `updateTask()` - Save edited task
- `deleteTask()` - Remove task from array
- `toggleComplete()` - Mark task as complete/incomplete
- `renderTasks()` - Display tasks in DOM
- `updateProgress()` - Update progress bar
- `saveTasksToLocalStorage()` - Persist data
- `loadTasksFromLocalStorage()` - Load saved data

## What I Learned
- DOM manipulation and event handling
- State management using JavaScript arrays
- Local storage for data persistence
- Building reusable UI components
- Writing clean, maintainable frontend code

## Future Improvements
- Drag and drop task reordering
- Dark mode
- Notifications / reminders
- Backend integration

---

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

**Built with ❤️ for students who want to stay organized**
