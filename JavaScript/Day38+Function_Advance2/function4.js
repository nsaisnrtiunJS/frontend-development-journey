
// 🚀 Day 38 – Functions Advanced
//                  1️⃣ Higher Order Functions

// 01. A Higher Order Function is a function that:
// 02. Takes another function as an argument, OR
// 03. Returns a function

// Example
function greet(name) {
  return "Hello " + name;
}
function processUser(callback) {
  console.log(callback("Samiul"));
}
// processUser(greet);




// 🧠 Practice Problems
// Tell the output.
//                      Question 1
function greet(name){
  return "Hello " + name;
}
function process(callback){
  console.log(callback("Ali"));
}
process(greet);   // Output => "Hello Ali"




//                          Question 2
function calculate(a, b, operation){
  return operation(a, b);
}
const add = (x, y) => x + y;

console.log(calculate(5, 3, add));   // Output => 8




//                   Question 3
function outer(){
  return function(){
    console.log("Inside");
  }
}
const result = outer();
// result();   // Output => "Inside"





//                  Practice Questions 
// 4️⃣ Higher Order Function Practice
// Question 11
function operate(a, b, fn) {
  return fn(a, b);
}

function add1(x, y) {
  return x + y;
}

console.log(operate(4, 6, add1));

// 1️⃣ Which function is higher order?   => operate() is a higher order function because it takes a function as an argument
// 2️⃣ What is the output?  => Output will be 10




//        5️⃣ Tricky Function Questions
// Question 12
// What will be the output?
function test() {
  return
  5;
}

console.log(test());   // Output will be => undefined because after return keyword function will dismissed or end



//                    Question 13
// What will this print?
function greet(name = "Guest") {
  console.log("Hello " + name);
}
greet();   // Output => "Hello Guest"



//                       Question 14
// What will this output?
function outer() {
  let a = 10;

  function inner() {
    console.log(a);
  }

  inner();
}
outer();   // Output => 10



//                6️⃣ Small Real-World Problem
// Question 15
// Create a function that calculates the total price including tax.
// Example:

// totalPrice(100, 10) → 110
// Where
// 100 = price
// 10 = tax %
function totalPrice(price,tax){
    return price + (tax/100 * price)
}
console.log(totalPrice(250,5));





// 🔥 Now I want to push you to the next level
// Try these 3 very important function problems.
// Problem 1 (VERY IMPORTANT)
function outer() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}
const counter = outer();
counter();  // Output => 1
counter();  // Output => 2
counter();  // Output => 3
// What will be the output?




// Problem 2 (Arrow Function Trap)
// What will this print?
const obj = {
  name: "Samiul",
  greet: () => {
    console.log(this.name);
  }
}
obj.greet();   // Output => undefined




// Problem 3 (Advanced Callback)
// Write a function:
// repeat(fn, n)
function repeat(fn, n){
    for(let i = 1; i <= n; i++){
        fn()
    }
}
repeat(() => console.log("Hello"), 2)
// Output: Hello Hello Hello




// 🔥 Now let's test your real JavaScript understanding
// Try these 3 tricky interview questions.
// Question 1 (Closure Trap)
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
    },
    getCount() {
      return count;
    }
  }
}

const counter1 = createCounter();

counter1.increment();
counter1.increment();

console.log(counter1.getCount());
// What will be the output? => 2




// Question 2 (Function Hoisting)
// What will this print?

// console.log(add2(2,3));  // Error:- add2() is not a function
var add2 = function(a,b){
  return a + b;
}




// Question 3 (this Keyword)
const user = {
  name: "Samiul",
  greet() {
    function sayHi() {
      console.log(this.name);
    }

    sayHi();
  }
}
user.greet();
// What will be printed?  => undefined because here greet() is called with object but sayHi() is called as regular function and regular function don't care about surrounding object, they set this to the global window








// 🔥 Now I will give you 3 VERY HARD JavaScript questions
// Even experienced developers sometimes fail these.
// Hard Question 1 — Closure Loop Trap
// What will be printed?

for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}
// Output => It will print 3 after 1 second




// Hard Question 2 — Another this Trap
const person = {
  name: "Samiul",
  greet: function() {
    console.log(this.name);

    setTimeout(function() {
      console.log(this.name);
    }, 1000);
  }
};

person.greet();
// What will be printed? => first print "Samiul" and then print undefined





// Hard Question 3 — Function + Scope
let a = 10;
function test() {
  console.log(a);

  let a = 20;
}
test();
// What will happen? => cannot assign a before initialization