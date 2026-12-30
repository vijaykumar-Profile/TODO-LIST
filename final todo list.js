let Addtask = document.querySelector(".add-task");

// Display task
let all = document.querySelector(".all");
let completed = document.querySelector(".completed");
let pending = document.querySelector(".pending");
let clearall = document.querySelector(".clear-all");

// Active filter
let activeFilter = "all";

// Filter function
function filterTasks() {
    let allTask = document.querySelectorAll(".tasks");
    allTask.forEach(function(task) {
        let result = task.querySelector(".task-check");
        if (activeFilter === "all") {
            task.style.display = "flex";
        }
        else if (activeFilter === "completed") {
            task.style.display = result.checked ? "flex" : "none";
        }
        else if (activeFilter === "pending") {
            task.style.display = result.checked ? "none" : "flex";
        }
    });
}

// Display all tasks
all.addEventListener("click", function() {
    activeFilter = "all";
    filterTasks();
});

// Display completed tasks
completed.addEventListener("click", function() {
    activeFilter = "completed";
    filterTasks();
});

// Display pending tasks
pending.addEventListener("click", function() {
    activeFilter = "pending";
    filterTasks();
});

// Clear all tasks
clearall.addEventListener("click", function() {
    let allTask = document.querySelectorAll(".tasks");
    allTask.forEach(function(task) {
        task.remove();
    });
    count = 0;
    ccount = 0;
    updateCount();
});

// Count task
let ctask = document.querySelector(".c-task");
let Ccompleted = document.querySelector(".c-completed");
let Cpending = document.querySelector(".c-pending");
let count = 0;
let ccount = 0;
let pcount = 0;

function updateCount() {
    ctask.innerHTML = count;
    Ccompleted.innerHTML = ccount;
    Cpending.innerHTML = count - ccount;
}

// Add task with event
Addtask.addEventListener("click", function() {

    let tasklist = document.querySelector(".task-list");
    let Entertask = document.getElementById("Enter-task");

    // Add new task
    tasklist.insertAdjacentHTML("beforeend",
        `<div class="tasks">
            <div class="tasks-child">
                <input type="checkbox" class="task-check">
                <p class="task-text">${Entertask.value}</p>
            </div>
            <div class="sign"></div>
            <div class="tasks-button">
                <button type="button" class="edit">
                    <img src="pic/pencil.png" alt="edit">
                </button>
                <button type="button" class="delete">
                    <img src="pic/red-trash.png" alt="delete">
                </button>
            </div>
        </div>`
    );

    // Update total task count
    count++;
    updateCount();

    // Select newly added task elements
    let newtask = tasklist.lastElementChild;
    let taskcheck = newtask.querySelector(".task-check");
    let tasktext = newtask.querySelector(".task-text");
    let completesign = newtask.querySelector(".sign");

    // Apply active filter to new task
    filterTasks();

    // Complete task
    taskcheck.addEventListener("change", function() {
        if (taskcheck.checked) {
            ccount++;
        } else {
            ccount--;
        }
        tasktext.classList.toggle("checked");
        completesign.classList.toggle("tasks-completed");
        updateCount();
        // Update task visibility
        filterTasks();
    });

    // Edit task
    let edits = newtask.querySelector(".edit");
    edits.addEventListener("click", function() {
        tasktext.innerHTML = `
            <div class="donerename">
                <input type="text" class="rename-task" placeholder="Rename Your Task">
                <button type="button" class="done">Done</button>
            </div>`;
        let done = newtask.querySelector(".done");
        let renametext = newtask.querySelector(".rename-task");
        done.addEventListener("click", function() {
            tasktext.innerHTML = renametext.value;
        });
    });

    // Delete task
    let deletes = newtask.querySelector(".delete");
    deletes.addEventListener("click", function() {
        if (taskcheck.checked) {
            ccount--;
        }
        count--;
        updateCount();
        newtask.remove();
    });
});