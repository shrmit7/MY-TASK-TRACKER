const InputTask = document.getElementById("InputTask");
const addbtn = document.getElementById("addbtn");
const taskList = document.getElementById("taskList");
const allbtn = document.getElementById("allbtn");
const compbtn = document.getElementById("compbtn");
const pendbtn = document.getElementById("pendbtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addbtn.addEventListener("click", function() {
    let taskname = InputTask.value.trim();
    if (taskname === "") {
        alert("Please enter a task!!");
        return;
    }
    let newtask = {
        name: taskname,
        completed: false
    };
    tasks.push(newtask);
    saveTasks();
    display();
    InputTask.value = "";
});

function display(taskstoshow = tasks) {
    taskList.innerHTML = "";
    taskstoshow.forEach((task) => {
        let li = document.createElement("li");
        li.textContent = task.name;

        if (task.completed === true) {
            li.classList.add("completed");
        }

        let completebtn = document.createElement("button");
        completebtn.classList.add("complete-btn");
        if (task.completed === false) {
            completebtn.textContent = "Complete";
        } else {
            completebtn.textContent = "Undo";
        }

        completebtn.addEventListener("click", function() {
            if (task.completed === false) {
                task.completed = true;
            } else {
                task.completed = false;
            }
            saveTasks();
            display();
        });
        
         let dltbtn = document.createElement("button");
         dltbtn.classList.add("dlt-btn");
        dltbtn.textContent = "Delete";
        dltbtn.addEventListener("click", function() {
            tasks = tasks.filter((t) => {return t.name !== task.name});
            saveTasks();
            display();
        });

        let buttonContainer = document.createElement("div");
        buttonContainer.classList.add("button-container");
        buttonContainer.appendChild(completebtn);
        buttonContainer.appendChild(dltbtn);
        li.appendChild(buttonContainer);
        taskList.appendChild(li);
    });
}

pendbtn.addEventListener("click", () => {
    let pendingTasks = tasks.filter((task) => {
        return task.completed === false;
    });
    display(pendingTasks);
});
compbtn.addEventListener("click", () => {
    let completedTasks = tasks.filter((task) => {
        return task.completed === true;
    });
    display(completedTasks);
});
allbtn.addEventListener("click", () => {
    display();
});

display();