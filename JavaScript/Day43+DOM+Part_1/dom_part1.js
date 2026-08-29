
// 1️⃣ What is the DOM?
// DOM means Document Object Model.
// When a browser loads an HTML page, it converts the HTML into a tree-like structure of objects.

console.log(document);
let para1 = document.getElementById("para1")
// console.log(para1);   // It will print entire tag with element 
// console.log(para1.innerText);    // It will print only element which is inside a tag. forExample :- here print "First"




//              4️⃣ Changing Text (innerText)
// We can change text using innerText.

// Let's change inner text 
let para2 = document.getElementById("para2")
let changeText = para2.innerText = "Welcome to para2"
// console.log(changeText);





//               5️⃣ querySelector()
// Selects the first matching element.
let cpara1 = document.querySelector(".para")
// console.log(cpara1);  
// console.log(cpara1.innerText);





//               6️⃣ querySelectorAll()
// Selects all matching elements 
let allPara = document.querySelectorAll(".para")
// console.log(allPara);

















// 🧠 Practice (Day 43)
// Tell the output or result.
// Question 1
// HTML
// JavaScript
const el = document.getElementById("title");
console.log(el.innerText);
// What prints? => Hello




// Question 2
// HTML
// JavaScript
const sec = document.querySelector(".text");
console.log(sec.innerText);
// Output?  => A




// Question 3
// HTML
// JavaScript
const items = document.querySelectorAll(".item");
console.log(items.length);
// Output?  =>  2




// Question 4
// HTML
// JavaScript
const elmnt = document.getElementById("title");
elmnt.innerText = "Hi";
console.log(elmnt.innerText);
// Output?  => Hi



let arr = [250, 645,  300, 900, 50]
let newAr = []
for(let n of arr){
    let num = (n * 90) / 100
    newAr.push(num)
}
console.log(newAr);