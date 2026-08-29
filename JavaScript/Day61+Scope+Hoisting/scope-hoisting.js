
// 🧠 PART 1 — SCOPE (Foundation of JS Brain)

// 👉 Scope = Where a variable can be accessed
// There are three types of scope and these are :-
// 01. Global Scope,
// 02. Block Scope,
// 03. Function Scope 

// Global Scope 
// let n = 10    // This is a global scope so, you can access everywhere
// function num(){
//     console.log(n);
// }
// num()



// Function Scope 
// function numb(){
//     let a = 10;  // This is function scope so you can only access them inside this function.
//     console.log(a);
// }



// Block Scope 
// {      // Block scope ko aap block scope ke andar hi access kar sakte ho, (let, const)
//     let b = 5;
//     console.log(b);
// }



// Function Scope 
// {
//     var ab = 20  // var ek function scope he so you can access that outside the block too.
// }
// console.log(ab);






// 🧠 PART 2 — HOISTING (JS Magic 😈)
// 👉 Hoisting = JS moves declarations to top before execution

// 01. Var Hoisting 
// console.log(a);   // undefined
// var a = 5;

// Behind the scene 
// isme behind the scene kay hota he,pehle
//  var a;
//  console.log(a);
//  a = 5  // behind the scene work like this 



// 02. Let & Const Hoisting (trickey)
// console.log(b);   // reference error: b is not defined
// let b = 3;
// Because of Temporal Dead Zone (TDZ)


// ******* TDZ me important Headers:-
// 👉 Time between:
// 01. Memory alocate,
// 02. and initialize
// Memory alocate and initialize ka between jo time lagta he use Temporal Dead Zone kehta he

// {
//     console.log(a);  
//     let a = 5
// }
// This Zone = Temporal Dead Zone 




// 🔥 3. Function Hoisting
// ✅ Function Declaration
// name()   // Sam
// function name(){
//     console.log("Sam");
// }
// Hoisting works for function declaration not for function expression

// Function expression 
// name()
// let name = function(){
//     console.log("Sam");
// }






// A. Memory Phase:-
// 01. Variable (undefined)
// 02. Function (fully stored)
// B. Code runs line by line 







// ⚔️ PRACTICE QUESTIONS (VERY IMPORTANT)

// ❓ Q1
// console.log(a);   // undefined
// var a = 10;


// ❓ Q2
// console.log(b);   // Reference Error:- b is not defined at ...
// let b = 20;


// ❓ Q3
// sayHi();    // Hi
// function sayHi() {
//   console.log("Hi");
// }


// ❓ Q4
// sayHi();   // Type Error:-
// var sayHi = function () {
//   console.log("Hi");
// };


// ❓ Q5 (🔥 tricky)
// var x = 10;
// function test() {
//   console.log(x);   // undefined
//   var x = 20;
// }

// test();   // undefined






// function counter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// let a = counter()
// let b = counter()
// a()
// a()
// b()



// *** Trickey quiestion 
// for (var i = 1; i <= 3; i++) {
//   setTimeout(function () {
//     console.log(i);
//   }, 1000);
// }
// It will print 4 three times  because "var" is a function scope variable so after checking 3<=3, it will increase i to 4 now and it will print 4 after 1 second









