
// 🗓️ Month 2 – JavaScript Core
// 📅 Day 32 – Operators in JavaScript


// What is Operators ?
// Operators are special symbol or keyword that perform some action on values and variables



//                   🎯 Today’s Goal

// 01. By the end of today, you must:
// 02. Understand different types of operators
// 03. Know difference between == and ===
// 04. Understand truthy & falsy values
// 05.Practice in console




//                 1️⃣ Arithmetic Operators
// Arithmetic Operation used to perform calculation
let a = 7;
let b = 2;
console.log(a+b);    // 9
console.log(a%b);    // 1



//                 2️⃣ Assignment Operators
// Assignment Operators used to assign values, Let's see some example:-
let a1 = 5;
console.log(a1 += 3);    // 8
console.log(a1 *= 2);    // 10



//                 3️⃣ Comparison Operators (VERY IMPORTANT)
// Comparison Operators used to compare two or more than 2 values 
console.log(5 == "5");     // True
console.log(5 === "5");    // False
console.log(5 != "5");     // False
console.log(5 !== "5");    // True




//                🔥 == vs === (Critical Concept)
//  == (Loose equality) :-  01. Only check values ,  02. Converts datatypes automatically
Example:- 5 == "5"  // true

// === (Strict Equality):- 01. Check values and type ,  02. No type conversion




//                4️⃣ Logical Operators
console.log(5 > 2 && 5 < 2);     // False
console.log(5 > 2 || 5 < 2);     // True






//                5️⃣ Truthy & Falsy (Powerful Concept)
// In JavaScript some values are act like false :- 1. false, 2. null. 3. empty String(""), 4. NaN, 5. Undefined, 6. 0(zero)   
// **** Everything else true ****
// for example : - if("hello") console.log("Run!");






// 🔥 The Real Rule
// + → Can mean addition OR string concatenation
// -, *, /, % → Always try numeric conversio