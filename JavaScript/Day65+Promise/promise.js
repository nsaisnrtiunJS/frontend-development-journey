
// 🧠 PART 1 — Why Promises Exist
// => Because problem in callback. For example:-
// login(() => {
//     getUser(()=> {
//         getP();
//         })Posts(() => {
//             showPos()
//     })
// })
// Problems:- 01. Messy code.  02. hard to understand.  03. Hard to debug. 

// *** And it's solution is Promise
// ** I promise I will give you result later 




// 🧠 PART 2 — Promise Basics
// Let's create Promise basic
// let promise = new Promise((res,rej)=> {
//     let success = true;
//     if(success){
//         res("Data fetched")
//     } else{
//         rej("Data reject")
//     }
// })
// promise
// .then((data) =>{
//     console.log(data);
// })
// .catch((err) => {
//     console.log(err);
// })



// 🔥 PART 5 — Real Example (Async)
// function fetchData(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject("Error: Occurred")
//         }, 2000)
//     })
// }

// fetchData()
// .then((data) => {
//     console.log(data);
// })
// .catch((err) =>{
//     console.log(err)
// })



// ⚡ PART 6 — Promise Chaining (VERY IMPORTANT)
// function step1(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Fetching data 1...");
//             resolve()
//         }, 1000)
//     })
// }
// function step2(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Fetched data 1");
//             console.log("Fetching data 2");
//             resolve()
//         }, 1500)
//     })
// }
// function step3(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Fetched data 2");
//             console.log("Fetching data 3...");
//             resolve()
//         }, 1500)
//     })
// }
// function step4(){
//     return new Promise(() => {
//         setTimeout(() => {
//             console.log("Fetched data 3");
//         }, 1500)
//     })
// }

// step1()
// .then(step2)
// .then(step3)
// .then(step4)




// 🧠 PART 7 — Return Value in Chain
// function getValue(){
//     return new Promise((resolve) => {
//         resolve(3)
//     })
// }

// getValue()
// .then((data) => {
//     console.log(data);
//     return data + 2
// })
// .then((data) => {
//     console.log(data);
// })





// 🎯 YOUR TASK (VERY IMPORTANT)
// 🔥 Task 1:
// Predict output:

// Promise.resolve(10)
//   .then((res) => {
//     console.log(res);
//     return res + 5;
//   })
//   .then((res) => {
//     console.log(res);
//   });
// It will print 10 and 15


// 🔥 Task 2:
// Create your own Promise:
// Resolve after 2 sec
// Print "Hello Promise"
// let myPromise = new Promise((resolve) => {
//     setTimeout(() => resolve("Hello Promise"), 1000)
// })
// myPromise
// .then((data) => {
//     console.log(data);
// })


// 🔥 Task 3:
// Fix this:
// step1()
//     .then(step2)
//     .then(step3)



// Promise.resolve(1)
//   .then((x) => x + 1)
//   .then((x) => {
//     throw new Error("Error happened");
//   })
//   .then((x) => console.log(x))
//   .catch((err) => console.log("Caught:", err.message))
//   .then(() => console.log("After catch"));

































////////////////////////////////////////////////////////////
// From here I am going to practice promises 

// 🎯 Your First Practice
// ✅ Task 1
// Create a promise that:
// resolves after 2 sec
// prints "Hello Promise"
// let promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Hello Promise")
//   }, 2000)
// })
// promise.then((data) => {
//   console.log(data);
// })


// ✅ Task 2
// Create a promise:
// if number > 5 → resolve "Big"
// else → reject "Small"
// let promise = new Promise((resolve, reject) => {
//   let number = 5;
//   if(number > 5){
//     resolve("Big")
//   } else{
//     reject("Small")
//   }

// })
// promise
// .then((data) => {
//   console.log(data);
// })
// .catch((err) => {
//   console.log(err)
// })


// ✅ Task 3
// Convert this to Promise:
// setTimeout(() => {
//     console.log("Done");
// }, 1000);
// let promise = new Promise((res, rej) => {
//   setTimeout(() => {
//     res("Done")
//   }, 1000)
// })
// promise.then((data) => {
//   console.log(data);
// })



// ✅ Task 1
// Create 3 functions:
// wakeUp()
// brush()
// eat()
// 👉 Chain them using promises
// function wakeUp(){
//   return Promise.resolve("Wake up")
// }
// function brush(data){
//   return Promise.resolve(data + "--> Brush my teeth.")
// }
// function eat(data){
//   return Promise.resolve( data + "--> Eat the meal.")
// }
// wakeUp()
// .then(brush)
// .then(eat)
// .then((data) => {
//   console.log("Morning routine complete! ");
//   console.log(data)
// })
// .catch((err) => {
//   console.error("Morning routine failed: ", err)
// })



// ✅ Task 2
// Create chain:
// number → double → add 5 → square
// const number = (n) => Promise.resolve(n);
// const double = (val) => Promise.resolve(val * 2)
// const add5 = (val) => Promise.resolve(val + 5)
// const square = (val) => Promise.resolve(val * val)

// number(5)
// .then(double)
// .then(add5)
// .then(square)
// .then((finalVal) => {
//   console.log("Final value is - ", finalVal)
// })
// .catch((err) => {
//   console.log("Calculation Error: ", err);
// })



// ✅ Task 3
// Create a promise chain where:
// step2 fails (reject)
// handle using .catch()
// let first = (val) => Promise.resolve(val)
// let sec = () => Promise.resolve(new Error("This is not happen! "))

// first("Calculation starts from here...")
// .then(sec)
// .then((data) => console.log("Success ", data))
// .catch((err) => console.log("Calculation Error: ", err.message))



// 🟢 Level 1 — Basics (Build Foundation)
// ✅ Problem 1
// Create a promise that resolves after 1 second
// 👉 Output: "Hello after 1 sec"
// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     // resolve("Hello after 1 sec.")
//     reject("Reject after 1 sec.")
//   }, 1000)
// })
// promise
// .then((msg) => console.log(msg))
// .catch((err) => console.log("Error: ", err))



// ✅ Problem 2
// Create a promise:
// if number is even → resolve "Even"
// else → reject "Odd"
// let evenOdd = new Promise((resolve, reject) => {
//   let number = 5
//   if(number % 2 === 0){
//     resolve("Even")
//   } else{
//     reject("Odd")
//   }
// })
// evenOdd
// .then((result) => console.log(result))
// .catch((err) => console.log("Error: ", err))


// ✅ Problem 3
// Convert this into promise:
// setTimeout(() => {
//     console.log("Task done");
// }, 1000);
// let promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Task done")
//   }, 1000)
// })
// promise
// .then((value) => console.log(value))
// .catch((err) => console.log("Error occurred: ", err))


// ✅ Problem 4
// Create a promise that:
// resolves "Success"
// handle using .then()
// const promise = new Promise((resolve, reject) => {
//   resolve("Success")
// })
// promise
// .then((data) => console.log(data))


// ✅ Problem 5
// Create a promise that:
// rejects "Error occurred"
// handle using .catch()\
// const promise = new Promise((resolve, reject) => {
//   reject("Error occurred")
// })
// promise
// .then((data) => console.log(data))
// .catch((err) => console.log(err))


// ✅ Problem 6
// Create chain:
// Start → Step1 → Step2 → Step3 → End
// 👉 Each step should return a promise
// function start(){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Start...");
//       resolve()
//     }, 1000)
//   })
// }
// function step1(){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 1");
//       resolve()
//     }, 1000)
//   })
// }
// function step2(){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 2");
//       resolve("Step 2")
//     }, 1000)
//   })
// }
// function step3(){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 3");
//       resolve()
//     }, 1000)
//   })
// }
// function end(){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Finally work completed");
//       resolve()
//     }, 1000)
//   })
// }
// start()
// .then(step1)
// .then(step2)
// .then(step3)
// .then(end)
// .then((data) => console.log(data))
// .catch((err) => console.log("Error occurred: ", err))
////////////////////////////OR/////////////////////////////////////
// const delayLog = ((msg, time = 1000, passTheData) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(msg);
//       resolve(passTheData)
//     }, time)
//   })
// })
// delayLog("Start...")
// .then(() => delayLog("step 1", 1000, "Final success"))
// .then((data) => delayLog("step 2", 1000, data))
// .then((data) => delayLog("Step 3", 1000, data))
// .then((data) => delayLog("Finally work completed", 1000, data))
// .then((data) => {
//   console.log("Result received at end: ", data);
// })
// .catch((err) => console.log("Error: ", err))


// ✅ Problem 7
// Number pipeline:
// 👉 Input: 2
// 👉 Steps:
// multiply by 2
// add 3
// square
// 👉 Final output should be printed
// const pipeline = ((num) => {
//   return new Promise((resolve, reject) => {
//       resolve(num)
//   })
// })
// pipeline(2)
// .then((num) => num * 2)
// .then((num) => num + 3)
// .then((num) => num * num)
// .then((val) => console.log("Final value is: ", val))
// .catch((err) => console.log("Error: ", err))


// ✅ Problem 8
// Create 3 functions:
// login()
// getData()
// showData()
// 👉 Chain them using .then()
// function login(){
//   return new Promise((resolve, reject) => {
//     setTimeout(()=> {
//       console.log("User logged in");
//       resolve({id : 1, name : "Sam"})
//     }, 1000)
//   })
// }
// function getData(User){
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log(`Getting posts ${User.name}...`);
//       resolve(["Post 1", "Post 2", "Post 3", "Post 4"])
//     }, 1000)
//   })
// }
// function showData(posts){
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log(`Getting posts: ${posts}...`);
//       resolve(posts)
//     }, 1000)
//   })
// }
// login()
// .then(getData)
// .then(showData)
// .then((finalData) => {
//   console.log(`Final data shown: ${finalData.length}`);
// })


// ✅ Problem 9
// Create a chain where:
// step1 passes "A"
// step2 adds "B"
// step3 adds "C"
// 👉 Output: "ABC"
// function step1(){
//   return new Promise((resolve) => {
//     setTimeout(()=> {
//       let val = "A"
//       console.log(val);
//       resolve("A")
//     }, 1000)
//   })
// }
// function step2(data1){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       let val = data1 + "B"
//       console.log(val);
//       resolve(val)
//     }, 1000)
//   })
// }
// function step3(data2){
//   return new Promise((resolve)=> {
//     setTimeout(() => {
//       let val = data2 + "C"
//       console.log(val);
//       resolve(val)
//     }, 1000)
//   })
// }
// step1()
// .then(step2)
// .then(step3)
// .then((finalChar) => {
//   console.log("All char add in a line : ", finalChar);
// })
// .catch((err) => {
//   console.log("Reference Error: ", err);
// })


// ✅ Problem 10
// Create promise chain with delay:
// Step1 (1 sec)
// Step2 (1 sec)
// Step3 (1 sec)
// const delayMsg = ((msg, time = 1000, msgToPass) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(msg);
//       resolve(msgToPass)
//     }, time)
//   })
// })
// delayMsg("Start...")
// .then(() => delayMsg("Step 1"))
// .then(() => delayMsg("Step 2", 1000, "Succeed"))
// .then((data) => delayMsg("Step 3", 1000, data))
// .then((data) => {
//   console.log("Final message: ", data);
// })
// .catch((err) => {
//   console.log("Reference Error: ", err);
// })


// 🔵 Level 3 — Real-Life Simulation
// ✅ Problem 11
// Simulate:
// Download file
// Open file
// Process file
// 👉 Use chaining
// function downloadFile(){
//   return new Promise((resolve) => {
//     console.log("📥 Downloading...");
//     setTimeout(() => resolve("report.txt"), 1000)
//   })
// }
// function openFile(filename){
//   return new Promise((resolve) =>{
//     console.log(`🔓 Opening ${filename}...`);
//     setTimeout(() => resolve(`${filename} (opened)`), 1000)
//   })
// }
// function processFile(fileStatus){
//   return new Promise((resolve) => {
//     console.log(`⚙️ Processing content...`);
//     setTimeout(() => resolve(`${fileStatus} -> [Processed ✅]`), 1000)
//   })
// }
// downloadFile()
// .then(openFile)
// .then(processFile)
// .then((finalstatus) => {
//   console.log("Final report: ", finalstatus);
// })
// .catch((err) => {
//   console.log("Disk Error: ", err);
// })


// ✅ Problem 12
// Simulate user system:
// login user
// fetch profile
// fetch posts
// function loginUser(){
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Fetching user...");
//       resolve({userId : 1, name : "samnas"})
//     }, 1000)
//   })
// }
// function fetchProfile(user){
//   return new Promise((resolve)=> {
//     setTimeout(() => {
//       console.log(`Fetching profile : ${user.name}`);
//       resolve({...user, bio: "Software Engineer", status : "Active"})
//     }, 1000)
//   })
// }
// function fetchPosts(userWithProfile){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(`Fetching posts for id : ${userWithProfile.userId}`);
//       const posts = ["Post 1", "Post 2", "Post 3"]
//       resolve({user : userWithProfile, posts : posts})
//     }, 1000)
//   })
// }
// loginUser()
// .then(fetchProfile)
// .then(fetchPosts)
// .then((fullData) => {
//   console.log(`✅ Final System State:`, fullData)
// })
// .catch((err) => {
//   console.log("System error: ", err);
// })


// ✅ Problem 15
// Create promise:
// randomly resolve or reject
// 👉 Handle both cases
// const resRej = new Promise((resolve, reject) => {
//   let ranNum = Math.random()
//   if(ranNum > 0.5){
//     resolve("Number is too hing then required")
//   } else{
//     reject("number is too low then required")
//   }
// })
// resRej
// .then((data) => console.log("Success: ", data))
// .catch((err) => console.log("Error: ", err))



// 🔴 Level 4 — Error Handling (VERY IMPORTANT)
// ✅ Problem 16
// Create chain:
// step1 works
// step2 fails
// step3 should NOT run
// 👉 handle error
// const step1 = (() => Promise.resolve("Payment processing..."))
// const step2 = (() => Promise.reject(new Error("Payment failed!")))
// const step3 = ((data) => {
//     console.log("This section should not run");
//     return Promise.resolve(`${data} -> Payment recept`)
// })

// step1()
// .then(step2)
// .then(step3)
// .then((data) => {
//     console.log("Final success: ", data);
// })
// .catch((err) => {
//     console.log("Critical Failure: ", err.message);
// })


// ✅ Problem 17
// Create chain:
// step1 → success
// step2 → reject
// catch error and print "Recovered"
// const step1 = (() => Promise.resolve("step 1 Success"))
// const step2 = (() => Promise.reject(new Error("step 2 Reject")))

// step1()
// .then(step2)
// .catch((err) => {
//     console.log("Error caught: ", err.message);
//     return "Recovered value"
// })
// .then((val) => {
//     console.log("Process state: ", val);
// })


// ✅ Problem 18
// Create chain:
// error happens
// still continue next step
// 👉 (hint: return something in catch)
// let step1 = (() => Promise.resolve("step 1 success"))
// let step2 = (() => Promise.reject(new Error("step 2 reject")))

// step1()
// .then(step2)
// .catch((err) => {
//     console.log("Error caught: ", err.message);
//     return "Still continue..."
// })
// .then((data) => {
//     console.log("Eventually succeed: ", data);
// })
