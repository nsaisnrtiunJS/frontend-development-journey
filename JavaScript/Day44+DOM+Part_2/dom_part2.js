
// 📅 Day 44 — DOM Content Manipulation
// Yesterday (Day 43) you learned how to select elements using:
// 01. getElementById()
// 01. querySelector()
// 03. querySelectorAll()
// Today we learn how to change the content of those elements.

// let title = document.getElementById("title")
// title.innerText = "Welcome"
// console.log(title.innerHTML);


// let box = document.getElementById("box")
// box.innerHTML = "<h2>Hello</h2>"
// box.innerHTML = "<p>Paragraph</p>"
// console.log(box);


// let el = document.getElementById("title")
// console.log(el.textContent);



// let item = document.querySelectorAll(".item")
// item.forEach(item => {
//     item.innerText = "Grapes"
// })
// console.log(item);










// 🧠 Practice (Day 44)
// Tell the output or result.
// Question 1
const el = document.getElementById("titl");
el.innerText = "Hi";
console.log(el.innerText);
// Output?  => Hi




// Question 2
const box = document.getElementById("box");
box.innerHTML = "<p>Welcome</p>";
// What appears on the page?  => <p>Welcome</p> will appear inside the div#box 




// Question 3
const ele = document.querySelector("h1");
ele.innerText = "<b>Hello</b>";
// What will appear on the page?


let item = document.querySelectorAll(".item")
console.log(item.length);