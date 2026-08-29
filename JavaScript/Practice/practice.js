
//                        1️⃣ Variables + Data Types
// Problem 1
// Create variables for:
// let name = "Sam"
// let age = 21
// let isStudent = true
// console.log(`${name} is ${age} years old. Student: ${isStudent}`);



// Problem 2
// Store a product name, price, and stock status in variables and print them.
// let productName = "Laptop"
// let price = 99000
// let inStock = true
// console.log(` Product : ${productName} \n Price : ${price} \n In Stock : ${inStock}`);



// Problem 3
// Store a user’s first name and last name and combine them into full name.
// let firstName = "Sam"
// let lastName = "Islam"
// let fullName = firstName + " " + lastName
// console.log(fullName);



// Problem 4
// Create a variable storing a number as string "500" and convert it to a number.
// let number = "500"
// let strToNum = Number(number)
// console.log(strToNum);
// console.log(typeof strToNum);



// Problem 5
// Check the data type of these values:
// "Hello"
// 25
// true
// null
// undefined
// console.log(typeof "Hello");
// console.log(typeof 25);
// console.log(typeof true);
// console.log(typeof null);
// console.log(typeof undefined);



//                   2️⃣ Operators (Real Life Calculations)
// Problem 6
// A product costs ₹1200.
// Add 18% GST and print final price.
// let cost = 1200
// let GST = 18
// console.log(`Total Price: ` + (118 / 100) * 1200);



// Problem 7
// A person earns ₹30000 salary.
// Expenses:
// let salary = 30000
// let Rent = 10000
// let Food = 5000
// let Transport = 2000
// console.log(`Remaining Money : ` + (salary - (Rent + Food + Transport)));



// Problem 8
// Calculate total marks of a student:
// Calculate Average also 
// let Math = 85
// let English = 78
// let Science = 92

// let totalMarks = Math + English + Science
// let averageMarks = totalMarks / 3
// console.log(totalMarks);
// console.log(averageMarks);



// Problem 9
// Convert hours into minutes.
// Example: 2 hours → 120 minutes
// let hours = 4
// let hoursToMinutes = hours * 60
// console.log(hoursToMinutes);



// Problem 10
// Swap two numbers without third variable.
// let a = 10;
// let b = 20;

// [a,b] = [b,a]
// console.log(a,b);




//                     3️⃣ Conditions (Used Everywhere)
// Problem 11
// Check if a person is eligible to vote.
// let age1 = 21
// if(age1 >= 18){
//     console.log("Eligible for vote");
// } else {
//     console.log("Not eligible for vote");
// }



// Problem 12
// Check if a number is even or odd.
// let numbers1 = 12
// if(numbers1 % 2 === 0){
//     console.log("Even");
// } else {
//     console.log("Odd");
// }



// Problem 13
// Check if a student passed or failed.
// Pass marks = 40
// let marks = 45
// if(marks >= 40){
//     console.log("Pass");
// } else{
//     console.log("Fail");
// }



// Problem 14
// Check the largest number among three numbers.
// let a1 = 11
// let a2 = 6;
// let a3 = 7;
// if(a1>a2 && a>a3){
//     console.log("Largest number is " + a1);
// } else if(a2>a1 && a2>a3){
//     console.log("Largest number is " + a2);
// } else{
//     console.log("Largest number is " + a3);
// }



// Problem 15
// Check if a password length is at least 8 characters.
// let password = "asfsd1"
// if(password.length >= 8){
//     console.log("Valid Password");
// } else {
//     console.log("Password should be at least 8 characters.");
// }



//                    4️⃣ Loops (Real World Iterations)
// Problem 16
// Print numbers from 1 to 10 using a loop.
// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }



// Problem 17
// Print even numbers from 1 to 20.
// for(let i = 1; i <= 20; i++){
//     if(i % 2=== 0){
//         console.log(i);
//     }
// }



// Problem 18
// Calculate sum of numbers from 1 to 100.
// let sum = 0
// for(let i = 1; i<= 100; i++){
//     sum += i
// }
// console.log(sum);



// Problem 19
// Print a multiplication table of 5.
// let table = 5
// for(let i = 1; i <= 10; i++){
//     let table = i * 5
    // console.log(table);
// }



// Problem 20
// Count how many numbers are divisible by 3 between 1 and 50.
// let count = 0
// for(let i = 1; i <= 50; i++){
//     if(i % 3 === 0){
//         count++
//     }
// }
// console.log(count);



//                 5️⃣ Functions (Used in Every Project)
// Problem 21
// Create a function greetUser(name) that prints:
// Hello Samiul
function greetUser(name){
    return "Hello " + name
}
// greetUser("Sam")



// Problem 22
// Create a function to add two numbers.
function add(a,b){
    return a + b
}
// console.log(add(2,3));



// Problem 23
// Create a function that returns square of a number.
function square(n){
    return n * n
}
// console.log(square(5));



// Problem 24
// Create a function to check even or odd number.
function chkEvenOdd(n){
    if(n % 2 === 0){
        return "Even"
    }
    return "Odd"
}
// console.log(chkEvenOdd(52));



// Problem 25
// Create a function that converts Celsius to Fahrenheit.
// Formula: F = (C * 9/5) + 32
function celsiusToFahrenheit(c){
    return (c * 9/5) + 32
}
// console.log(celsiusToFahrenheit(5));




//                 6️⃣ Arrays (Most Important)
// Problem 26
// Create an array of 5 fruits and print them.
// let fruits = ["Apple","Banana","Orance","Pineapple","Papaya","DragonFruit"]
// for(let fruit of fruits){
//     console.log(fruit);
// }



// Problem 27
// Add "Mango" to this array.
// let fruits1 = ["Apple","Banana","Orange"]
// fruits1.push("Mango")
// console.log(fruits1);



// Problem 28 & Problem 29
// Remove the first item from this array.
// let languages = ["HTML","CSS","JavaScript","React"]
// languages.shift()
// console.log(languages);

// Print array length.
// console.log(languages.length);



// Problem 30
// Loop through an array and print each element.
// let nums = [10,20,30,40,50]
// for(let num of nums){
//     console.log(num);
// }




//                    7️⃣ Real Project Array Problems
// Problem 31
// A shopping cart contains prices:
// Calculate total cart value.
// let cartValue = [1200, 800, 450, 300]
// let sum1 = 0
// for(let value of cartValue){
//     sum1 += value
// }
// console.log(sum1);  // Output => 2750



// Problem 32 & Problem 33
// Find largest number in an array.
// let numbers = [45,12,89,33,67]
// let maxNum = numbers.reduce((a,b) => a > b ? a : b)
// console.log(maxNum);

// Find smallest number in an array.
// let smallest = numbers.reduce((a,b) => a < b? a : b)
// console.log(smallest);



// Problem 34
// Count numbers greater than 50.
// let nums1 = [20,60,30,80,10,90,110,112]
// let count1 = 0
// let dekhteHe = nums1.reduce((acc,curr) => {
//     if(curr > 50){
//         return count1++
//     }
// })
// console.log(count1);



// Problem 35
// Convert all items into uppercase.
// let tools = ["html","css","javascript"]
// let upperCase = tools.map(lan => lan.toUpperCase())
// console.log(upperCase);



// Problem 36
// Reverse an array.
// let arr = [1,2,3,4,5]
// let emptyArr = []
// for(let i = arr.length-1; i >=0; i--){
//     emptyArr.push(arr[i])
// }
// console.log(emptyArr);



// Problem 37
// Remove duplicate values.
// let nums2 = [1,2,2,3,4,4,5]
// usign new Set 
// let remDuplicate = [...new Set(nums2)]
// console.log(remDuplicate);

// OR   // using filter
// let remove = nums2.filter((num, index) => {
//     return nums2.indexOf(num) === index
// })
// console.log(remove);

// OR   // Using reduce() method
// let removeDuplicate = nums2.reduce((acc,curr) => {
//     if(!acc.includes(curr)){
//         acc.push(curr)
//     }
//     return acc
// }, [])
// console.log(removeDuplicate);



// Problem 38
// Check if "React" exists in array.
// let comLan = ["HTML","CSS","JavaScript","React"]
// if(comLan.includes("React")){
//     console.log("True");
// }



// Problem 39
// Sort numbers smallest to largest.
// let nums3 = [45,12,78,3,90]
// nums3.sort((a,b) => a-b)
// console.log(nums3);



// Problem 40
// Add 18% GST to each price.
// Expected: [118,236,354]
// let n3 = [100,200,500]
// let calculateWithGST = n3.map(num => (118 / 100) * num)
// console.log(calculateWithGST);






