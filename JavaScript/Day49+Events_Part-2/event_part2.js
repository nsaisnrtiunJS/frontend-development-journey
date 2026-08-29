// 📅 Day 49 — Event Types (Real Interaction)

// Yesterday (Day 48) you learned event basics.
// Today we learn important event types used in real apps.
// These are used in:
// Forms
// Search bars
// To-Do apps
// Login systems




// 1️⃣ input Event (VERY IMPORTANT 🔥)
// let text = document.getElementById("text")
// let liveText = document.getElementById("liveText")

// text.addEventListener("input", () => {
//     liveText.innerText = text.value;
// })

// 2️⃣ change Event
// Triggered when value is changed and user leaves the input.
// text.addEventListener("change", () => {
//     console.log(text.value);
// })




// 3️⃣ keydown Event
// Triggered when a key is pressed.
// document.addEventListener("keydown", (event)=>{
//     console.log(event);
// })

// 🎯 Detect Enter Key
// let input = document.getElementById("textInp")
// input.addEventListener("keydown", (event) => {
//     if(event.key === "event"){
//         console.log("Enter pressed");
//     }
// })





// 4️⃣ submit Event (FOR FORMS)
// let form = document.getElementById("form")
// form.addEventListener("submit", (event) => {
//     event.preventDefault()
//     console.log("Form submitted!");
// })




// 🧠 Problem 1 — Add Task on Enter
// 👉 User types in input
// 👉 Presses Enter → item added to list
// (Hint: keydown + Enter key)
// let lists = document.getElementById("lists")
// let input = document.getElementById("inp")

// document.addEventListener("keydown", (e) => {
//     let text = input.value.trim()

//     if(e.key === "Enter"){
//         if(text !== ""){
//             let li = document.createElement("li")
//             li.innerText = text

//             lists.appendChild(li)
//         }
//         input.value = ""
//     }
// })






// 🧠 Problem 2 — Live Character Count
// 👉 Input field
// 👉 Show number of characters while typing
// Example:
// Input: Samiul  
// Output: 6 characters
// (Hint: input event)

// let inp = document.getElementById("input");
// let out = document.getElementById("output")

// inp.addEventListener("input", () => {
//     let charCount = inp.value.length;
//     out.innerText = `You have typed: ${charCount}`
// })






// 🧠 Problem 3 — Form Submit Message
// 👉 Form with input
// 👉 On submit:
// prevent reload
// show message: "Form submitted successfully"

// let form = document.getElementById("submit-form")
// let formInp = document.getElementById("form_inp")
// form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     alert("Form submitted successfully")
//     formInp.value = ""
// })






// 🧠 Problem 4 (🔥 Real App)
// 👉 Input + Button
// 👉 If input empty → show alert
// 👉 Else → add item
// (Hint: condition + input.value)
let todoInp = document.getElementById("todo-inp")
let addBtn = document.getElementById("addBtn")
let listItem = document.getElementById("listItems")
addBtn.addEventListener("click", () => {
    let text = todoInp.value.trim()

    if(text === ""){
        alert("Write task first!")
    } else{
        let li = document.createElement("li")
        li.innerText = text

        listItem.appendChild(li)
        todoInp.value = ""
    }
})