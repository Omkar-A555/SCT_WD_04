
const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const taskTime = taskDateTime.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const taskContent = document.createElement("span");
  taskContent.textContent = taskTime ? `${taskText} (⏰ ${taskTime})` : taskText;
  li.appendChild(taskContent);

  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  // Complete Button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });
  actions.appendChild(completeBtn);

  // Edit Button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit task:", taskText);
    if (newTask) {
      taskContent.textContent = taskTime ? `${newTask} (⏰ ${taskTime})` : newTask;
    }
  });
  actions.appendChild(editBtn);

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });
  actions.appendChild(deleteBtn);

  li.appendChild(actions);
  taskList.appendChild(li);

  taskInput.value = "";
  taskDateTime.value = "";
}
