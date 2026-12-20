import { fetchTasks } from './api.js';
import { Task, TaskManager } from './taskManager.js';

const loadBtn = document.getElementById('loadTasksBtn');
const statusMessage = document.getElementById('statusMessage');
const taskList = document.getElementById('taskList');
const manager = new TaskManager();

async function loadTasks() {
  loadBtn.disabled = true;
  statusMessage.textContent = 'Loading tasks...';

  try {
    const rawTasks = await fetchTasks();
    const jsonData = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(jsonData);
    const tasks = parsedTasks.map(task => new Task(task.id, task.title, task.completed));

    manager.setTasks(tasks);
    renderTasks();
    statusMessage.textContent = '';
  } catch (error) {
    statusMessage.textContent = 'Error loading tasks.';
  } finally {
    loadBtn.disabled = false;
  }
}

function createActionButton(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', action);
  return button;
}

function createTaskElement(task) {
  const element = document.createElement('div');
  element.className = 'task';
  if (task.completed) element.classList.add('completed');

  const title = document.createElement('span');
  title.textContent = task.title;

  const toggle = createActionButton('Toggle', () => {
    manager.toggleTask(task.id);
    renderTasks();
  });
  const remove = createActionButton('Delete', () => {
    manager.removeTask(task.id);
    renderTasks();
  });

  element.appendChild(title);
  element.appendChild(toggle);
  element.appendChild(remove);
  return element;
}

function renderTasks() {
  taskList.textContent = '';
  if (manager.tasks.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = 'No tasks to display.';
    taskList.appendChild(emptyMessage);
    return;
  }
  manager.tasks.forEach(task => taskList.appendChild(createTaskElement(task)));
}

loadBtn.addEventListener('click', loadTasks);
