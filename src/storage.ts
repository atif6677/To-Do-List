import { Task } from "./task.js";

function saveTasks(tasks: Task[]): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(): Task[] {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
}

export { saveTasks, loadTasks };
