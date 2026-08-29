
// 📅 Day 51 — Project 1: Counter App

// This project will use:
// DOM ✅
// Events ✅
// Logic ✅
// 🎯 Project Goal

// You will build a Counter App with:
// ➕ Increase button
// ➖ Decrease button
// 🔄 Reset button

let display = document.getElementById("display")
let decBtn = document.getElementById("decBtn")
let resetBtn = document.getElementById("resetBtn")
let incBtn = document.getElementById("incBtn")
let five = document.getElementById("five")
let count = 0

decBtn.addEventListener("click", ()=> {
//     🧠 Task 1 — Prevent Negative
//     👉 Count should NOT go below 0

    // if(count > 0){
    //     count--;
    //     display.innerText = count;
    // }

    count--;
    display.innerText = count;

    // 👉 If count < 0 → text red
    if(count < 0){
        display.style.color = "red"
    }
})
resetBtn.addEventListener("click", () => {
    count = 0;
    display.innerText = count;
    // 👉 If count = 0 → text black
    if(count === 0){
        display.style.color = "black"
    }
})
incBtn.addEventListener("click", ()=> {
    count++;
    display.innerText = count;
    // 👉 If count > 0 → text green
    if(count > 0){
    display.style.color = "green";
}
})
// 🧠 Task 2 — Change Color
// 👉 If count > 0 → text green
// 👉 If count = 0 → text black
// 👉 If count < 0 → text red

// 🧠 Task 3 — Step Increase
// 👉 Add one more button: +5
// 👉 Clicking it → increases by 5
five.addEventListener("click", ()=> {
    count += 5;
    display.innerText = count;
})

// 🧠 Task 4 (🔥 Bonus)
// 👉 Add input:
// Enter number
// 👉 User enters value → click button → count increases by that number
let inputNums = document.getElementById("nums")
let addNum = document.getElementById("addNum")

addNum.addEventListener("click", () => {
    let inpNum = inputNums.value.trim()
    let num = Number(inpNum)
    count += num;
    display.innerText = count;
    inputNums.value = ""
})