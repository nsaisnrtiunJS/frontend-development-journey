
//                   1️⃣ for Loop (Most Important)
// *** Used when you know how many times to run.
// Structure:

// for (initialization; condition; update) {
//    // code
// }



//                    2️⃣ while Loop
// Used when you don’t know exact count.
// let i = initialization;
// while(condition){
//     // code 
//     update   //⚠ Important: If you forget i++ → infinite loop.
// }



//                     3️⃣ do...while
// Runs at least once.
// let i = initialization
// do{
//     //code
//     update
// } while(condition)




// *********  🔥 Important Keywords
// 01. break
// Stops loop immediately.

// 02. continue
// Skips current iteration.









//             🧠 Real Thinking Practice
// 1️⃣ Print numbers from 10 to 1
// for(let i = 10; i >= 1; i--){
//     console.log(i);
// }



// 2️⃣ Print only even numbers from 1 to 20
// for(let i = 1; i <= 20; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }



// 3️⃣ Find sum of numbers from 1 to 100
// let sum = 0
// for(let i = 1; i <= 100; i++){
//     sum += i
// }
// console.log(sum);

// While 
// let sum1 = 0
// let i = 1
// while(i <= 100){
//     sum1 += i
//     i++
// }
// console.log(sum1);



// 4️⃣ Print multiplication table of 5
// let tableOf = 5;
// for(let i = 1; i <= 10; i++){
//     let table = tableOf * i
//     console.log(table);
// }



//                  Reverse a number

// Simple way to solve this
// let numStr = "5432"
// let store = ""
// for(let i = numStr.length-1; i >= 0; i--){
//     store += numStr[i]
// }
// console.log(Number(store));

// Little bit harder and best way to solve this
    let num = 123
    let reversed = 0
    while(num > 0){
        // Get last digit of the number using %
        let getLast = num % 10

        // Add last Digit to reversed 
        reversed = (reversed * 10) + getLast

        // remove last digit from num 
        num = Math.floor(num / 10)
    }
    console.log(reversed);
