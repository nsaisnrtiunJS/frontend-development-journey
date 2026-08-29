
// 📅 Day 54 — Project 4: To-Do App 🔥

// This project is:
// 💼 Asked in interviews
// 🧠 Tests real logic
// ⚙️ Used in real apps
let input = document.getElementById("display")
let btn = document.getElementById("add")
let ul = document.getElementById("lists")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []


// Create Reusable Function
function renderTask(task){
    // create li items 
    let li = document.createElement("li")
    li.innerText = task
    li.addEventListener("click", () => {
        li.classList.toggle("active")
    })

    // create delete button 
    let delBtn = document.createElement("button")
    delBtn.innerText = "Delete"
    delBtn.addEventListener("click", () => {
        li.remove()

        // agar same task add ho jaye then agar user ek ko delete kare to both will be deleted
        tasks = tasks.filter(t => t !== task)

        // save again to localStorage
        localStorage.setItem("tasks", JSON.stringify(tasks))
    })
    li.appendChild(delBtn)
    ul.appendChild(li)
}

// show saved tasks on load 
tasks.forEach(task => {
    renderTask(task)
})


// add task function 
function addTask(){
    let value = input.value.trim()
    if(value === "")return ;

    tasks.push(value)

    // saved to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks))

    renderTask(value)

    input.value = ""
}

// saved item to ul when clicked by cursor / button
btn.addEventListener("click", addTask)


// saved Item when click by keyboard Enter
input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        addTask()
    }
})






















// let display = document.getElementById("display")
// let add = document.getElementById("add")
// let ul = document.getElementById("lists")

// let savedItem = JSON.parse(localStorage.getItem("tasks")) || []


    
//     function addTask(){
//         let task = display.value.trim()

//         if(task !== ""){
//             // Create li item 
//             let li = document.createElement("li")
//         // add text to li 
//             li.innerText = task

//         // li ko ul ke andar append karo 
//             ul.appendChild(li)

//             li.addEventListener("click", () => {
//                 li.classList.toggle("active")
//             })

//             // create delete button for every list item 
//             let delBtn = document.createElement("button")
//             delBtn.innerText = "Delete"
//             li.appendChild(delBtn)


//             // delBtn.addEventListener("click",() => {
//             //     li.remove()
//             // })

    
            
//         // after adding task to li, display have to clean 
//             display.value = ""
//         }
//     }


//     // Click on "Enter button", task will be saved 
//     add.addEventListener("click", addTask)


//     // This is for when you click on add button, task will be saved 
//     display.addEventListener("keydown", (e) => {
//         if(e.key === "Enter"){
//             addTask() 
//         }
//     })

    // This is for when you double click on li item, item will be removed 
// ul.addEventListener("dblclick", (event) => {
//     if(event.target.tagName === "LI"){
//         event.target.remove()
//     }
// })