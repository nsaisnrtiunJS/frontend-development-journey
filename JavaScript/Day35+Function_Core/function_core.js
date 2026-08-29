
//           📅 Day 35 – Functions (Core JavaScript)
// Today we focus only on core basics of functions — no advanced topics yet.

// 1️⃣ What is a Function?
// A function is: A reusable block of code that performs a specific task.


// 🧠 Day 35 Practice Tasks
// Do NOT skip.
//                          🔥 Task 1:
// Create a function that:
// Takes a number
// Returns square of that number
function square(num){
    return num * num;
}
let makeSquare = square(5)
// console.log(makeSquare);



//                          🔥 Task 2:
// Create a function that:
// Takes a number
// Returns "Positive", "Negative", or "Zero"
function PNZero(num){
    if(num === 0){
        return "Zero"
    } else if(num > 0){
        return "Positive"
    } else{
        return "Negative"
    }
}
let num = PNZero(10)
// console.log(num);



// 🔥 Task 3:
// What will this print?
function test() {
    return;
    console.log("Hello");
}
// console.log(test());

// Explain why :- It will print Undefined because nothing has returned and "Hello" won't print because after return keyword nothing will be read, after return keyword function will break"




//////////////////////////////////////////////////////
// console.log(add(5 + 2));
const add = function(a,b){
    return a + b;
}
// This function won't work because const is hoisted but they are stay in special zone that is called Temporal Tead Zone that's why they are not initialized during hoisting






var x = 10;
function test(){
    console.log(x);
    var x = 20;
}
test();   //  It will print Undefined. var is function scope which is hoisted that's why return undefined. there is a global x = 10 but inside function's x = 20 override global x