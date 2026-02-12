let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const text = document.getElementById("taskInput").value;
    const date = document.getElementById("taskDate").value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        date: date,
        completed: false
    });

    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <div class="task-details">
                <span>${task.text}</span>
                <span class="time">${task.date ? "⏰ " + task.date : ""}</span>
            </div>
            <div class="actions">
                <button class="complete" onclick="toggleTask(${index})">✔</button>
                <button class="edit" onclick="editTask(${index})">✏</button>
                <button class="delete" onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

renderTasks();