let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks
        .filter(task => {
            if (filter === "completed") return task.completed;
            if (filter === "pending") return !task.completed;
            return true;
        })
        .forEach((task, index) => {
            let li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            li.innerHTML = `
                <span onclick="toggleComplete(${index})">${task.text}</span>
                <div>
                    <button onclick="editTask(${index})">edit</button>
                    <button onclick="deleteTask(${index})">delete</button>
                </div>
            `;

            taskList.appendChild(li);
        });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
    input.value = "";
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    let newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
    }
}

function filterTasks(type) {
    renderTasks(type);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

window.onload = function () {
    renderTasks();
};
