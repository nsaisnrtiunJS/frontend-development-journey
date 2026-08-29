
// Full To-Do App 

let input = document.getElementById("display")
let addBtn = document.getElementById("add")
let list = document.getElementById("lists")

let allBtn = document.getElementById("all")
let completedBtn = document.getElementById("completed")
let pendingBtn = document.getElementById("pending")

let clearBtn = document.getElementById("clearAll")
let counter = document.getElementById("counter")

// 👉 Load from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

// 🧠 Render Function
function renderTask(task, index){
    let li = document.createElement("li")
    li.innerText = task.text

    if(task.completed){
        li.classList.add("active")
    }

    // Toggle Complete
    li.addEventListener("click", () => {
        li.classList.toggle("active")
        tasks[index].completed = !tasks[index].completed
        saveData()
    })

    // 🗑️ Delete Button
    let delBtn = document.createElement("button")
    delBtn.innerText = "Delete"

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        tasks.splice(index, 1)
        saveData()
        showTasks()
    })

    // ✏️ Edit Button
    let editBtn = document.createElement("button")
    editBtn.innerText = "Edit"

    editBtn.addEventListener("click", (e) => {
        e.stopPropagation()

        let newText = prompt("Edit task:", task.text)

        if(newText && newText.trim() !== ""){
            tasks[index].text = newText.trim()
            saveData()
            showTasks()
        }
    })

    li.appendChild(editBtn)
    li.appendChild(delBtn)

    list.appendChild(li)
}

// 🧠 Show Tasks
function showTasks(filteredTasks = tasks){
    list.innerHTML = ""
    filteredTasks.forEach((task, index) => {
        renderTask(task, index)
    })
}

// 🧠 Save Data
function saveData(){
    localStorage.setItem("tasks", JSON.stringify(tasks))
    updateCounter()
}

// ➕ Add Task
function addTask(){
    let value = input.value.trim()
    if(value === "") return;

    let newTask = {
        text: value,
        completed: false
    }

    tasks.push(newTask)
    saveData()
    showTasks()

    input.value = ""
}

// 📊 Counter
function updateCounter(){
    let total = tasks.length
    let completed = tasks.filter(t => t.completed).length
    let pending = total - completed

    counter.innerText = `Total: ${total} | Completed: ${completed} | Pending: ${pending}`
}

// 🧹 Clear All
clearBtn.addEventListener("click", () => {
    tasks = []
    saveData()
    showTasks()
})

// 🔍 Filters
allBtn.addEventListener("click", () => {
    showTasks(tasks)
})

completedBtn.addEventListener("click", () => {
    let filtered = tasks.filter(t => t.completed)
    showTasks(filtered)
})

pendingBtn.addEventListener("click", () => {
    let filtered = tasks.filter(t => !t.completed)
    showTasks(filtered)
})

// 🎯 Events
addBtn.addEventListener("click", addTask)

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        addTask()
    }
})

// 🚀 Initial Load
showTasks()
updateCounter()