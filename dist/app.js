import { saveTasks, loadTasks } from "./storage.js";
const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskName = document.getElementById("taskName");
const taskDate = document.getElementById("taskDate");
let tasks = loadTasks();
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        const label = document.createElement("label");
        label.textContent = `${task.name} — Due: ${task.dueDate}`;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));
        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.addEventListener("click", () => deleteTask(task.id));
        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
    saveTasks(tasks);
}
function addTask(name, dueDate) {
    const newTask = {
        id: Date.now(),
        name,
        dueDate,
        completed: false,
    };
    tasks.push(newTask);
    renderTasks();
}
function toggleTask(id) {
    tasks = tasks.map((task) => task.id === id ? Object.assign(Object.assign({}, task), { completed: !task.completed }) : task);
    renderTasks();
}
function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (taskName.value.trim() && taskDate.value) {
        addTask(taskName.value, taskDate.value);
        form.reset();
    }
});
renderTasks();
export { addTask, toggleTask, deleteTask, renderTasks };
