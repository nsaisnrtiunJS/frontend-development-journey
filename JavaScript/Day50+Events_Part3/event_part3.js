
// 📅 Day 50 — Events Advanced (Final Day)
// Today you’ll learn concepts that make your code smart and scalable.


// 1️⃣ event Object
// Whenever an event happens, JavaScript gives us an event object.
// let btn = document.getElementById("btn")
// btn.addEventListener("click", (event)=> {
//     console.log(event);
// })


// 2️⃣ event.target (VERY IMPORTANT 🔥)
// Gives the exact element that triggered the event.
// document.addEventListener("click", (event) => {
//     console.log(event.target);
// })
// 👉 If you click a button → prints button
// 👉 If you click a div → prints div



// 🎯 Real Use (To-Do App)
// Let's check about "event Delegation"
let input = document.getElementById("text")
let btn = document.getElementById("btn")
let lists = document.getElementById("lists")

btn.addEventListener("click", ()=> {
    let text = input.value.trim()

    if(text !== ""){

        currentItem = Array.from(lists.querySelectorAll("li")).map(li => li.innerText.toLowerCase())

        if(currentItem.includes(text.toLowerCase())){
            alert("This item is already in the list!")
            input.value = "";
            return;
        }
        let li = document.createElement("li")
        li.innerText = text

        lists.appendChild(li)
        input.value = ""
    }
})
// Event Delegation 
lists.addEventListener("click", (event) => {
    if(event.target.tagName === "LI"){
        event.target.remove();
    }
})





// 3️⃣ Event Bubbling (Concept)
// When an event happens:
// 👉 It starts from child → parent → up
let parent = document.getElementById("parent")
let child = document.getElementById("child")
parent.addEventListener("click",() => {
    console.log("Parent clicked");
})

child.addEventListener("click", () => {
    console.log("Child clicked");
})

// 4️⃣ Stop Bubbling
// child.addEventListener("click", (event) => {
//     event.stopPropagation();
// })

// child.addEventListener("click", (event) => {
//     console.log(event.target);
// })
// *** What does event.target return ? => it returns element I mean the button or which element you will click 



// Question 2
// 👉 You click a button inside a div
// 👉 Both have click events
// What will happen?
// => It prints first Child clicked then Parent clicked 





// Question 3
// 👉 How to stop parent event from running?
// => I have to use event.stopPropagation() to stop parent event 