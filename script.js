const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Добавление задачи
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if(e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if(taskText === "") return;

  const li = document.createElement("li");

  // текст задачи
  const span = document.createElement("span");
  span.textContent = taskText;
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // кнопка удалить
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}
