
// 📅 Day 36 — Functions Deep (Part 2)
// Today we cover 3 important things about functions:

// 1️⃣ Default Parameters
// 2️⃣ Function inside Function
// 3️⃣ Callback Function (basic idea)



// 🧠 Day 36 Practice (Real Function Thinking)
//                               Task 1
// Write a function that:
// Takes two numbers
// If second number is missing
// Return square of first number
// Example:
// calculate(5) → 25
// calculate(5,3) → 8
function numbers(n1,n2){
    if(n2 === undefined){
        return n1 * n1
    } else{
        return n1 + n2
    }
}
let num1 = numbers(5)
let num2 = numbers(5,3)
// console.log(num1);



// Task 2
// Write a function inside another function that prints:
// Learning JavaScript
function outer(){
    function inner(){
        console.log("Learning JavaScript");
    }
    inner()
}
outer()



//                   Task 3
// Explain in simple words:
// What is a callback function?
// => Callback is a function that is pass as an argument to another function 