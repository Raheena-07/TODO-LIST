
const todoList = document.getElementById("todoList");
let completedCount = 0;

function fetchTodos() {
  fetch("https://jsonplaceholder.typicode.com/todos")
    .then((response) => response.json())
    .then((data) => {
      displayTodos(data.slice(0, 20)); 
    })
    .catch((error) => {
      console.error("Error fetching todos:", error);
    });
}

function displayTodos(todos) {
  todos.forEach((todo) => {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    if (todo.completed) {
      li.classList.add("completed");
    }

    checkbox.addEventListener("change", function () {
      if (this.checked) {
        li.classList.add("completed");
        completedCount++;
      } else {
        li.classList.remove("completed");
        completedCount--;
      }

      checkCompletedFive().then((message) => {
        alert(message);
      }).catch(() => {});
    });

    li.appendChild(checkbox);
    li.appendChild(document.createTextNode(todo.title));
    todoList.appendChild(li);
  });
}

function checkCompletedFive() {
  return new Promise((resolve, reject) => {
    if (completedCount === 5) {
      resolve("🎉 Congrats. 5 Tasks have been Successfully Completed!");
    } else {
      reject();
    }
  });
}


document.getElementById("logout").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "index.html";
});

fetchTodos();