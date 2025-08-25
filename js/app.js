
  // Array to be able  to store tasks
  const tasks = [];
  // This code refers to DOM elements
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');
  const addBtn = document.getElementById('addBtn');

  // This code used to allow the user to add new task
  const addTask = () => {
    const taskName = taskInput.value.trim();
    if (taskName) {
      tasks.push({ name: taskName, done: false });
      taskInput.value = '';
      renderTasks(); } };

  // Toggle which referes to task completion
  const toggleTask = (index) => {
    tasks[index].done = !tasks[index].done;
    renderTasks();};

  // Code used to allow user to delete task
  const deleteTask = (index) => {
    tasks.splice(index, 1); // Removes task without leaving holes
    renderTasks();};

  // Render the task list
  const renderTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = task.done ? 'done' : '';
      li.innerHTML = `
        <span>${task.name}</span>
        <div class="task-buttons">
          <button class="toggle" onclick="toggleTask(${index})">Toggle</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </div>
      `; taskList.appendChild(li); });};

  // To check if all tasks are done every 10 seconds
  setInterval(() => {
    if (tasks.length > 0 && tasks.every(task => task.done)) {
      console.log('All tasks done!'); }}, 10000);
  // listener for add button
  addBtn.addEventListener('click', addTask);
  // listener for Enter key
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask(); });
