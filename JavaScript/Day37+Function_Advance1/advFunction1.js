// 🧠 Practice Questions (Important)
// Tell me the output.

//                          Question 1
const add = (a, b) => a + b;
console.log(add(2, 3));
// Output => 5



//                          Question 2
hello();
function hello(){
  console.log("Hi");
}
// Output => "Hi" because function declaration is hoisted



//                          Question 3
// hello1();
const hello1 = function(){
  console.log("Hi");
}
// Output => Error: hello is not defined at line number because function expression is not hoisted



//                          Question 4
const obj = {
  name: "Samiul",
  greet: () => {
    console.log(this.name);
  }
};
// obj.greet();   
// Output => undefined because arrow function don't have their own "this"



//                   1️⃣ Basic Function Practice
// Question 1
// Write a function that returns the sum of two numbers.
// Example: sum(5,3) → 8
function sum(a,b){
    return a + b;
}
sum(3,4)



// Question 2
// Write a function that checks if a number is even or odd.
// Example:
function checkEven(n){
    if(n % 2 === 0){
        return "Even"
    }
    return "Odd"
}
checkEven(4) // → "Even"
checkEven(7) // → "Odd"



// Question 3
// Create a function that returns the largest of two numbers.
// Example: max(10,20) → 20
function maxNum(...n){
    return Math.max(...n)
}
// console.log(maxNum(3,2,4,7,5,9));



// Question 4
// Write a function that converts minutes to seconds.
// Example:
// convert(5) → 300
function minToSec(m){
    return m * 60
}
// console.log(minToSec(5));



// 2️⃣ Intermediate Function Practice
// Question 5
// Write a function that returns the square of a number using an arrow function.
// Example:
// square(6) → 36
const square = a => a * a
// console.log(square(7));



// Question 6
// Write a function that counts the number of characters in a string.
// Example:
function charCount(str){
    let noSpace = str.replaceAll(" ", "")
    return noSpace.length;
}
// console.log(charCount("   h   e   ll o"));



// Question 7
// Write a function that reverses a string.
// Example:
function reverse(str){
    return str.split('').reverse().join('')
}
// console.log(reverse("hello"));  // → "olleh"



// Question 8
// Write a function that checks if a number is positive, negative, or zero.
// Example:
function checkNumber(n){
    if(n === 0){
        return "Zero"
    } else if(n > 0){
        return "Positive"
    }
    return "Negative"
}
// console.log(checkNumber(5));   // → "Positive"
checkNumber(-2)   // → "Negative"
checkNumber(0)   // → "Zero"



// 3️⃣ Callback Function Practice
//                        Question 9
// Complete the code so the callback runs.
function processUser(name, callback) {
  console.log("Processing " + name);
  // call callback
  callback()
}
// Call it like this:
function sayDone(){
    setTimeout(() => {
        console.log("Done");
    }, 1000)
}
processUser("Samiul", sayDone)



//                       Question 10
// What will be the output?
function first() {
  console.log("First");
}

function second(callback) {
  callback();
}
second(first);   // Output => "First"