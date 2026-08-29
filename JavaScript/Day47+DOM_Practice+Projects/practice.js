
// 📅 Day 47 — DOM Practice + Mini Project

// Now you will use everything you learned (Day 43–46):
// Select elements
let box = document.getElementById("box")

// Change text
box.textContent = "This is a box too."

// Style elements
box.style.backgroundColor = "yellow"

// Create elements
let newDiv = document.createElement("div")
box.appendChild(newDiv)
newDiv.textContent = "This is a child element of Div"
// Try to add new order list 
let ol = document.createElement("ol")
box.prepend(ol)

// Remove elements
newDiv.remove()
// 👉 Today we build real logic (like projects).

