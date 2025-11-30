
const prompt = require("prompt-sync")();

let tasks = [];


function addTask() {
    const task = prompt("Enter a task: ");

    if (!task.trim()) {
        console.log("Error: Task cannot be empty.");
        return;
    }

    tasks.push(task);
    console.log(`Added: "${task}"`);
}


function removeTask() {
    if (tasks.length === 0) {
        console.log("No tasks to remove.");
        return;
    }

    displayTasks();

    const index = Number(prompt("Enter task number to remove: "));

    if (isNaN(index) || index < 1 || index > tasks.length) {
        console.log("Error: Invalid task number.");
        return;
    }

    const removed = tasks.splice(index - 1, 1);
    console.log(`Removed: "${removed}"`);
}


function displayTasks() {
    console.log("\n=== Your Tasks ===");

    if (tasks.length === 0) {
        console.log("No tasks available.");
        return;
    }

    for (let i = 0; i < tasks.length; i++) {
        console.log(`${i + 1}. ${tasks[i]}`);
    }
}


function clearTasks() {
    tasks = [];
    console.log("All tasks cleared.");
}

console.log("=== TO-DO LIST MANAGER ===");

while (true) {
    console.log("\nCommands: add | remove | view | clear | exit");
    const cmd = prompt("Enter command: ").toLowerCase();

    if (cmd === "add") addTask();
    else if (cmd === "remove") removeTask();
    else if (cmd === "view") displayTasks();
    else if (cmd === "clear") clearTasks();
    else if (cmd === "exit") {
        console.log("Exiting...");
        break;
    } else {
        console.log("Error: Invalid command.");
    }
}

