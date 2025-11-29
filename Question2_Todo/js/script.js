var taskInput = document.getElementById('taskInput');
var addTaskBtn = document.getElementById('addTaskBtn');
var taskList = document.getElementById('taskList');

var editingItem = null; 

addTaskBtn.addEventListener('click', function () {
  var text = taskInput.value.trim();
  if (text === '') {
    return; 
  }

  if (editingItem === null) {
    taskList.innerHTML +=
      '<li>' +
        '<span class="task-text">' + text + '</span> ' +
        '<button onclick="editTask(this)">Edit</button> ' +
        '<button class="delete-btn" onclick="deleteTask(this)">Delete</button>' +
      '</li>';
  } else {
    var span = editingItem.querySelector('.task-text');
    span.textContent = text;
    editingItem = null;
    addTaskBtn.innerHTML = 'Add Task';
  }

  taskInput.value = '';
  taskInput.focus();
});

function editTask(button) {
  var li = button.parentNode;
  var span = li.querySelector('.task-text');

  taskInput.value = span.textContent;
  taskInput.focus();

  editingItem = li;
  addTaskBtn.innerHTML = 'Save';
}


function deleteTask(button) {
  var li = button.parentNode;
  taskList.removeChild(li);

  if (editingItem === li) {
    editingItem = null;
    addTaskBtn.innerHTML = 'Add Task';
    taskInput.value = '';
  }
}
