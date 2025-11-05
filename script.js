// Get elements
const addTaskBtn = document.getElementById("addTaskBtn");
const deleteTaskBtn = document.getElementById("deleteTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add task
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new <li> element
    const li = document.createElement("li");
    li.className = "list-group-item";

    // Task content
    li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div>
      <button class="btn btn-sm btn-warning editBtn">Edit</button>
      <button class="btn btn-sm btn-danger deleteBtn">X</button>
    </div>
  `;

    // Add toggle to mark complete
    li.addEventListener("click", (e) => {
        if (e.target.classList.contains("task-text")) {
            li.classList.toggle("completed");
        }
    });

    // Delete individual task
    li.querySelector(".deleteBtn").addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    });

    // Edit task
    li.querySelector(".editBtn").addEventListener("click", (e) => {
        e.stopPropagation();
        const newText = prompt("Edit your task:", taskText);
        if (newText) li.querySelector(".task-text").textContent = newText;
    });

    // Append task to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
});

// Delete all tasks
deleteTaskBtn.addEventListener("click", () => {
    taskList.innerHTML = "";
});