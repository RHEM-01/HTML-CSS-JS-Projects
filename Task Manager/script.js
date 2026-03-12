const in_progress_tasks = document.querySelector(".main-container .in-progress .tasks");
const completed_tasks = document.querySelector(".main-container .completed .tasks");

const modal_container = document.querySelector(".modal-container");
const modal = document.querySelector(".modal-container .modal");

const add_completed_task_btn = document.querySelector(".main-container .completed .header button");
const add_in_progress_task_btn = document.querySelector(".main-container .in-progress .header button");

let in_progress = JSON.parse(localStorage.getItem("in_progress")) || [];
let completed = JSON.parse(localStorage.getItem("completed")) || [];

add_in_progress_task_btn.addEventListener("click", () => openTaskModal('in_progress'));
add_completed_task_btn.addEventListener("click", () => openTaskModal('completed'));
modal_container.addEventListener("click", closeModal);

function openTaskModal(type) {
    modal_container.classList.add("show");
    modal.innerHTML = `
        <div class="form-card">
            <h1>Add ${type === 'completed' ? 'Completed' : 'New'} Task</h1>
            <form id="taskForm">
                <div class="input-group">
                    <label>Title</label>
                    <input type="text" placeholder="I am going to..." name="title" required />
                </div>
                <div class="input-group">
                    <label>Description</label>
                    <textarea placeholder="It is about..." name="description"></textarea>
                </div>
                <button type="submit">Add Task</button>
            </form>
        </div>
    `;

    const taskForm = document.getElementById("taskForm");
    taskForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(taskForm);
        const data = Object.fromEntries(formData.entries());
        const newTask = { ...data, id: Date.now() };

        // Push to the correct array based on type
        if (type === 'completed') {
            completed.push(newTask);
        } else {
            in_progress.push(newTask);
        }

        renderTasks();
        modal_container.classList.remove("show");
    });
}

function renderTasks() {
    if (in_progress.length > 0) {
        in_progress_tasks.innerHTML = in_progress.map(task => `
            <div class="task-item" draggable="true" data-id="${task.id}">
                <div class="task-header">
                    <h3>${task.title}</h3>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">&times;</button>
                </div>
                <p>${task.description}</p>
            </div>
        `).join('');
    } else {
        in_progress_tasks.innerHTML = `<p class="empty-msg">No tasks in progress</p>`;
    }

    if (completed.length > 0) {
        completed_tasks.innerHTML = completed.map(task => `
            <div class="task-item" draggable="true" data-id="${task.id}">
                <div class="task-header">
                    <h3>${task.title}</h3>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">&times;</button>
                </div>
                <p>${task.description}</p>
            </div>
        `).join('');
    } else {
        completed_tasks.innerHTML = `<p class="empty-msg">No tasks in completed</p>`;
    }

    localStorage.setItem("in_progress", JSON.stringify(in_progress));
    localStorage.setItem("completed", JSON.stringify(completed));

    console.log(Array.isArray(completed));

    addDragEvents();
}

function addDragEvents() {
    const items = document.querySelectorAll(".task-item");

    items.forEach(item => {
        item.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData('text/plain', e.target.dataset.id);
            item.classList.add('dragging');
        });

        item.addEventListener("dragend", () => {
            item.classList.remove('dragging');
        });
    });
}

[in_progress_tasks, completed_tasks].forEach(zone => {
    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("drop-hover");
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("drop-hover");
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove('drop-hover');
        const id = parseInt(e.dataTransfer.getData('text/plain'));

        moveTask(id, zone);
    })
});

function moveTask(id, targetZone) {
    let taskToMove;

    const inProgIndex = in_progress.findIndex(t => t.id === id);
    const compIndex = completed.findIndex(t => t.id === id);

    if (inProgIndex !== -1) {
        taskToMove = in_progress.splice(inProgIndex, 1)[0];
    } else if (compIndex !== -1) {
        taskToMove = completed.splice(compIndex, 1)[0];
    }

    if (targetZone.parentElement.classList.contains("completed")) {
        completed.push(taskToMove);
    } else {
        in_progress.push(taskToMove);
    }

    renderTasks();
}

function deleteTask(id) {
    const inProgIndex = in_progress.findIndex(t => t.id === id);
    if (inProgIndex !== -1) {
        in_progress.splice(inProgIndex, 1);
    } else {
        const compIndex = completed.findIndex(t => t.id === id);
        if (compIndex !== -1) {
            completed.splice(compIndex, 1);
        }
    }

    renderTasks();
}

function closeModal(e) {
    if (e.target === modal_container) modal_container.classList.remove("show");
}

renderTasks()