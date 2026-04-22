const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const todoList = document.getElementById("todo-list");

function addTodo() {
  const text = input.value.trim();

  if (text === "") {
    return;
  }

  const item = document.createElement("li");
  item.className = "todo-item";

  const span = document.createElement("span");
  span.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "删除";
  deleteButton.className = "delete-button";

  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.appendChild(span);
  item.appendChild(deleteButton);
  todoList.appendChild(item);

  input.value = "";
  input.focus();
}

addButton.addEventListener("click", addTodo);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});
