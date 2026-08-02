let tasks = [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");


function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(function(task) {
            return !task.completed;
        });

    }

    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function(task) {
            return task.completed;
        });

    }

    filteredTasks.forEach(function(task, index) {

        const li = document.createElement("li");

        li.classList.add("task-item");

        const taskContent = document.createElement("div");
        taskContent.classList.add("task-content");


        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(index, checkbox.checked);
        });


        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        taskText.classList.toggle("completed", task.completed);


        taskContent.appendChild(checkbox);
        taskContent.appendChild(taskText);

        li.appendChild(taskContent);


        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {

            li.classList.add("removing");

            setTimeout(function() {
                deleteTask(index);
            }, 300);

        });


        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateTaskCount();
}


function updateTaskCount() {

    const remainingTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent = 
        `${remainingTasks} task${remainingTasks !== 1 ? "s" : ""} remaining`;

}


function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }


    const newTask = {
        text: text,
        completed: false
    };


    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}


function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();
}


function toggleTask(index, completed) {

    tasks[index].completed = completed;

    saveTasks();

    renderTasks();
}


function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

}


addButton.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


loadTasks();

renderTasks();

allButton.addEventListener("click", function() {

    currentFilter = "all";

    renderTasks();

});


activeButton.addEventListener("click", function() {

    currentFilter = "active";

    renderTasks();

});


completedButton.addEventListener("click", function() {

    currentFilter = "completed";

    renderTasks();

});