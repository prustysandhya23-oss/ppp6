let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        text: taskInput.value,
        completed: false
    };

    saveTask(task);
    displayTask(task);

    taskInput.value = "";
}

function displayTask(task) {
    let li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
        li.classList.add("completed");
    }

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateTasks();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = () => {
        li.remove();
        updateTasks();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(displayTask);
}

function updateTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
