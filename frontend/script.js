const API_URL = 'http://localhost:8080/api/tasks';

const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const message = document.getElementById('message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const title = input.value.trim();
  if (!title) {
    showMessage('Escribe una tarea primero.');
    return;
  }

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });

  input.value = '';
  showMessage('Tarea guardada correctamente.');
  loadTasks();
});

async function loadTasks() {
  const response = await fetch(API_URL);
  const tasks = await response.json();

  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    li.innerHTML = `
      <span class="task-title ${task.completed ? 'completed' : ''}">${task.title}</span>
      <div class="actions">
        <button class="btn-complete" onclick="toggleTask(${task.id}, ${!task.completed})">
          ${task.completed ? 'Pendiente' : 'Completar'}
        </button>
        <button class="btn-delete" onclick="deleteTask(${task.id})">Eliminar</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

async function toggleTask(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });

  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  showMessage('Tarea eliminada.');
  loadTasks();
}

function showMessage(text) {
  message.textContent = text;
  setTimeout(() => {
    message.textContent = '';
  }, 2500);
}

loadTasks();
