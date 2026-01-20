const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
window.onload = loadTasks;

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = createTaskElement(taskText);
    taskList.appendChild(li);
    updateCounter();

    saveTasks();
    taskInput.value = "";
}

function createTaskElement(taskText, completed = false) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    if (completed) {
        li.classList.add("completed");
    }

    span.onclick = function () {
        li.classList.toggle("completed");
        saveTasks();
        updateCounter();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = function (e) {
        e.stopPropagation();
        const newText = prompt("Edit task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
            saveTasks();
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
        updateCounter();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}


function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        const li = createTaskElement(task.text, task.completed);
        taskList.appendChild(li);
    });
    updateCounter();
}
function updateCounter() {
    const total = document.querySelectorAll("li").length;
    const completed = document.querySelectorAll(".completed").length;
    document.getElementById("counter").textContent =
        `Tasks: ${total} | Completed: ${completed}`;
}
function showAll() {
    document.querySelectorAll("li").forEach(li => {
        li.style.display = "flex";
    });
}

function showCompleted() {
    document.querySelectorAll("li").forEach(li => {
        li.style.display = li.classList.contains("completed") ? "flex" : "none";
    });
}

function showPending() {
    document.querySelectorAll("li").forEach(li => {
        li.style.display = !li.classList.contains("completed") ? "flex" : "none";
    });
}


