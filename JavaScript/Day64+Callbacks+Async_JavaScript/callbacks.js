
// What is Synchronous?
// => Synchronous is a behavior of JS. It means first execute first line then second and so on.


// What is Asynchronous?
// => Asynchronous is also a behavior and it means JavaScript do not wait for setTimeout. Jo function fetch karne me time lega usko parallelly/(side by side )chalayega, jab fetch complete hoga to execute karega. 


// What is callbacks?  
// => Callback is a function that passed into another function.



// 🎯 YOUR TASK (IMPORTANT)
// 🔥 Task 1:
// Predict output:
// console.log("Start");

// setTimeout(() => {
//   console.log("Middle");
// }, 0);

// console.log("End");
// It will print Start -> End -> Middle


// 🔥 Task 2:
// Create your own:
// 👉 Function with callback:
// Print name
// Then callback prints “Done”
// function getName(name, callback){
//     console.log(name);
//     callback()
// }
// function done(){
//     console.log("Done");
// }
// getName("Sam", done)


// 🔥 Task 3:
// Fix callback hell (just try logic)
// function data1(callback){
//     setTimeout(() =>{
//         console.log("Getting data1...");
//         callback()
//     }, 3000)
// }

// function data2(callback){
//     setTimeout(() =>{
//         console.log("Getting data2...");
//         callback()
//     }, 2000)
// }

// function data3(callback){
//     setTimeout(() =>{
//         console.log("Getting data3...");
//         callback()
//     }, 1500)
// }

// function data4(callback){
//     setTimeout(() =>{
//         console.log("Getting data4...");
//         callback()
//     }, 1000)
// }


// function getAllData(){
//     data1(()=>{
//         console.log("I love to code");
//         data2(() =>{
//             console.log("I love to code");
//             data3(()=>{
//                 console.log("I love to code");
//                 data4(()=>{
//                     console.log("I love to code");
//                 })
//             })
//         })
//     })
// }
// getAllData()
























/////////////////////////////////////////////////////////////////
// ONLY CALLBACK PROBLEMS 
////////////////////////////////////////////////////////
// 🟢 Level 1 (Very Easy)

// ✅ Problem 1
// Create a function runTask that takes a callback and runs it.
// function runTask(callback){
//     callback()
// }
// runTask(function(){
//     console.log("Task Done");
// })


// ✅ Problem 2
// Create a function greetUser that takes name + callback
// function greetUser(name, callback){
//     callback(name)
// }
// function greet(name){
//     console.log(`Hello ${name}`);
// }
// greetUser("Sam", greet)


// ✅ Problem 3
// Create a function checkEven that takes a number and callback
// 👉 If even → callback runs
// 👉 If odd → print "Odd number"
// function checkEven(num, callback){
//     if(num % 2 === 0){
//         callback(num)
//     } else{
//         console.log('Odd number');
//     }
// }
// function callback(num){
//     console.log(num);
// }
// checkEven(6, callback)


// ✅ Problem 4
// Create a function repeat that runs callback 3 times
// 👉 Output:
// function repeat(callback){
//     for(let i = 1; i <= 3; i++){
//         callback()
//     }
// }
// function sayHi(){
//     console.log("Hello");
// }
// repeat(sayHi)


// ✅ Problem 5
// Create a function calculate(a, b, operationCallback)
// 👉 Test with:
// add
// multiply
// subtract
// function calculate(a,b,callback){
//     return callback(a,b)
// }
// function add(a,b){
//     return a + b;
// }
// function subtract(a,b){
//     return a - b;
// }
// function multiply(a,b){
//     return a * b;
// }
// console.log(calculate(6,2,add));


// ✅ Problem 6
// Create your own myForEach function
// myForEach([1,2,3], callback);
// function myForEach(arr, callback){
//     for(let i = 0; i < arr.length; i++){
//         callback(arr[i])
//     }
// }
// function callback(n){
//     console.log(n);
// }
// myForEach([1,2,3,4],callback)


// ✅ Problem 7
// Create your own myMap
// myMap([1,2,3], callback);
// function myMap(arr, callback){
//     let newArr = []
//     for(let i = 0; i < arr.length; i++){
//         let result = callback(arr[i])
//         newArr.push(result)
//     }
//     return newArr
// }
// function callback(arr){
//     return arr
// }
// console.log(myMap([1,2,3,4], callback));


// ✅ Problem 8
// Create your own myFilter
// myFilter([1,2,3,4], callback);
// function myFilter(arr, callback){
//     let newArr = []
//     for(let i = 0; i < arr.length; i++){
//         if(callback(arr[i])){
//             newArr.push(arr[i])
//         }
//     }
//     return newArr
// }
// function callback(arr){
//     return arr % 2 === 0
// }
// console.log(myFilter([1,2,3,4,5], callback));


// ✅ Problem 9
// Create a function processArray
// 👉 It should:
// take array + callback
// apply callback to each element
// return new array
// function processArray(arr, callback){
//     let newArr = []
//     for(let i = 0; i < arr.length; i++){
//         let result = callback(arr[i])
//         newArr.push(result)
//     }
//     return newArr;
// }
// function callback(num){
//     return num * 2
// }
// console.log(processArray([1,2,3,4,5], callback));


// ✅ Problem 10
// Create loginUser(username, callback)
// 👉 First print:
// Logging in...
// 👉 After 2 seconds:
// Welcome Sam
// function loginUser(username, callback){
//     console.log("Logging in...");
//     setTimeout(() =>{
//         callback(username)
//     }, 2000)
// }
// function callback(username){
//     console.log(`Welcome ${username}`);
// }
// loginUser("Sam", callback)


// ✅ Problem 11
// Create downloadFile(callback)
// 👉 Print:
// Downloading...
// 👉 After 2 sec:
// Download complete
// 👉 Then run callback
// function downloadFile(callback){
//     console.log("Downloading...");
//     setTimeout(() => {
//         console.log("Download completed");
//         callback()
//     },2000)
// }
// function callback(){
//     console.log("This is callback");
// }
// downloadFile(callback)


// ✅ Problem 12
// Create timer(seconds, callback)
// 👉 After given time → run callback
// function timer(sec, callback){
//     setTimeout(() => {
//         callback()
//     }, sec)
// }
// function callback(){
//     console.log("Callback run completed");
// }
// timer(1000, callback)


// ✅ Problem 13
// Create sumArray(arr, callback)
// 👉 Find total
// 👉 Pass result to callback
// function sumArray(arr, callback){
//     let sum = arr.reduce((a,b) => a + b,0)
//     callback(sum)
// }
// function callback(arr){
//     console.log(arr);
// }
// sumArray([1,2,3], callback)


// ✅ Problem 14
// Create findMax(arr, callback)
// 👉 Find max number
// 👉 Send it to callback
// function findMax(arr, callback){
//     let maxNum = arr.reduce((a,b) => a > b ? a : b, arr[0])
//     callback(maxNum)
// }
// function callback(num){
//     console.log(num);
// }
// findMax([1,2,3,4, 0, -4, 21, 17], callback)


// ✅ Problem 15
// Create stringProcessor(str, callback)
// 👉 Example callbacks:
// convert to uppercase
// reverse string
// function strProcessor(str, callback){
//     let upper = str.toUpperCase()
//     callback(upper)
// }
// function rev(str){
//     let rev = str.split('').reverse().join('')
//     console.log(rev);
// }
// strProcessor("hello", rev)


// ✅ Problem 16
// Create mathPipeline(num, callback)
// 👉 Example:
// double → add 5 → square
// 👉 Use different callbacks
// function mathPipeline(num, callback){
//     return callback(num)
// }
// function double(num){
//     return num * 2
// }
// function add5(num){
//     return num + 5
// }
// function square(num){
//     return num * num
// }
// console.log(mathPipeline(15, double));
// console.log(mathPipeline(15, add5));
// console.log(mathPipeline(15, square));


// ✅ Problem 17
// Create executeIfPositive(num, callback)
// 👉 If positive → run callback
// 👉 Else → print "Negative"
// function executeIfPositive(num, callback){
//     if(num > 0){
//         callback()
//     } else{
//         console.log("Negative");
//     }
// }
// function callback(){
//     console.log("Positive");
// }
// executeIfPositive(-1, callback)


// ✅ Problem 18
// Create customDelay(callback)
// 👉 Always run callback after 1 second
// function customDelay(callback){
//     setTimeout(() => {
//         callback()
//     }, 1000)
// }
// function callback(){
//     console.log("Callback run after 1 second");
// }
// customDelay(callback)


// ✅ Problem 19
// Create counter(n, callback)
// 👉 Print numbers 1 → n
// 👉 Call callback at end
// function counter(n, callback){
//     for(let i = 1; i <= n; i++){
//         console.log(i);
//     }
//     setTimeout(() => {
//         callback()
//     }, 1000)
// }
// function callback(){
//     console.log("Run callback");
// }
// counter(5, callback)


// ✅ Problem 20
// Create transformNumbers(arr, callback)
// 👉 Apply callback to every number
// 👉 Return new array
// function transformNumbers(arr, callback){
//     let newArr = []
//     for(let i = 0; i < arr.length; i++){
//         let result = callback(arr[i])
//         newArr.push(result)
//     }
//     return newArr
// }
// function callback(num){
//     return num * 2
// }
// console.log(transformNumbers([1,2,3,4], callback));


// ✅ Problem 21
// Create a function that:
// takes 2 callbacks
// runs first → then second
// function tasks(calback1, callback2){
//     callback1()
//     callback2()
// }
// function callback1(){
//     console.log("This is first callback");
// }
// function callback2(){
//     console.log("This is second callback");
// }
// tasks(callback1, callback2)


// ✅ Problem 22
// Create function:
// doTask(successCallback, failCallback)
// 👉 Randomly:
// call success OR fail
// function doTask(successCallback, failCallback){
//     let randomNum = Math.random()
//     if(randomNum > 0.5){
//         successCallback()
//     } else{
//         failCallback()
//     }
// }
// function successCallback(){
//     console.log("This is success callback");
// }
// function failCallback(){
//     console.log("This is fail callback");
// }
// doTask(successCallback, failCallback)