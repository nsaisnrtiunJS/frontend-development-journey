
// 📅 Day 40 – Arrays Advanced
// Today we learn the most important modern array methods used by developers everywhere (especially when working with React and Node.js).

// These methods are:
// 1️⃣ map()
// 2️⃣ filter()
// 3️⃣ reduce()

// These are called higher-order array methods because they use callback functions (which I learned on Day 38).





// 🧠 Practice Problems (Day 40)
// Tell the output.
//                          Question 1
const arr = [1,2,3];
const result = arr.map(num => num + 1);
// console.log(result);
// Output => [2,3,4]



//                          Question 2
const arr1 = [5,10,15,20];
const result1 = arr1.filter(num => num >= 15);
// console.log(result1);
// Output => [15,20]



//                          Question 3
const arr2 = [2,4,6];
const result2 = arr2.reduce((sum, num) => sum + num, 0);
// console.log(result2);
// Output => 12



//                         Question 4 (Important)
const arr3 = [1,2,3,4];
const result3 = arr3.filter(num => num % 2 !== 0);
// console.log(result3);
// Output => [1,3]





// Problem 1
// Return sum of all numbers
// Expected result:
let ar1 = [5,10,15]
let sum = ar1.reduce((sum,num) => sum + num, 0)
// console.log(sum);



// Problem 2
// Return largest number
// Expected: 9
let ar2 = [3,7,2,9,5]
let maxNum = ar2.reduce((acc,curr) => acc > curr? acc : curr)
// console.log(maxNum);



// Problem 3
// Return only even numbers
// Expected: [2,4,6]
let ar3 = [1,2,3,4,5,6]
let even = ar3.filter(num => num % 2 === 0)
// console.log(even);



// Problem 4
// Return new array with numbers doubled
// Expected: [4,8,12]
let ar4 = [2,4,6]
let doubled = ar4.map(num => num * 2)
// console.log(doubled);



// Problem 5 (Important)
// Convert this array into total price
// Expected: 600
let prices = [100,200,300]
let totalPrice = prices.reduce((total,num) => total + num, 0)
// console.log(totalPrice);



// Problem 6 – Count Even Numbers
// Input:
// Expected output: 3
let nums1 = [1,2,3,4,5,6]
let count = 0
for(let i = 0; i < nums1.length; i++){
    if(nums1[i] % 2 === 0){
        count++
    }
}
// console.log(count);



// Problem 7 – Sum of Only Even Numbers
// Input:
// Expected: 12
let nums2 = [1,2,3,4,5,6]
let total = 0
nums2.forEach(num => {
    if(num % 2 === 0){
        total += num
    }
})
// console.log(total);

// let nums2 = [1,2,3,4,5,6]
// let total = 0
// for(let i = 0; i < nums2.length; i++){
//     if(nums2[i] % 2 === 0){
//         total += nums2[i]
//     }
// }
// console.log(total);



// Problem 8 – Convert to Uppercase
// Input:
// Expected: ["JOHN","ALEX","MIKE"]
let str = ["john","alex","mike"]
let upperCase = str.map(str => str.toUpperCase())
// console.log(upperCase);



// Problem 9 – Get Ages Only
// Expected: [25,30,20]
let users = [
  {name:"John", age:25},
  {name:"Alex", age:30},
  {name:"Mike", age:20}
]
let getAge = users.map(user => user.age)
// console.log(getAge);



// Problem 10 – Total Price of Products
// Expected: 1800
let products = [
 {name:"Phone", price:500},
 {name:"Laptop", price:1000},
 {name:"Tablet", price:300}
]
let sum1 = 0
products.forEach((product) => {
    sum1 += product.price
})
// console.log(sum1);

// OR 
let totalPriceOfProducts = products.reduce((sum, p) => sum + p.price, 0)  // This is also a good way to calculate total product price
// console.log(totalPriceOfProducts);





///////////////////////////////////////////////////////////////
// Problem A – Get Users Above 25
// Expected:
// [
//  {name:"Alex", age:30},
//  {name:"Sara", age:35}
// ]

let person = [
 {name:"John", age:25},
 {name:"Alex", age:30},
 {name:"Mike", age:20},
 {name:"Sara", age:35}
]
let getUserAbove25 = person.filter(user => user.age > 25)
// console.log(getUserAbove25);



// Problem B – Square All Numbers
// Expected: [4,9,16]
// Input:
let nums = [2,3,4]
let square = nums.map(num => num * num)
// console.log(square);



// Problem C – Total Quantity
// Expected: 6
let cart = [
 {product:"Phone", qty:2},
 {product:"Laptop", qty:1},
 {product:"Tablet", qty:3}
]
let totalQuantity = cart.reduce((total, item) => total + item.qty,0)
// console.log(totalQuantity);









// Question 1 – Remove Duplicates
// Expected: [1,2,3,4]
let numbers = [1,2,2,3,3,4]
// simplest way is
let uniqueNum = [...new Set(numbers)]
// console.log(uniqueNum);
// OR 
const uniqueNumber = numbers.filter((num,index) => {
    return numbers.indexOf(num) === index
})
// console.log(uniqueNumber);
// OR 
let uniqueNumbers = numbers.reduce((acc,curr) => {
    if(!acc.includes(curr)){
        acc.push(curr)
    }
    return acc
}, [])
// console.log(uniqueNumbers);



// Question 2 – Find Maximum Number using reduce
// Expected: 15
let n = [5,9,2, -15,7]
let maxNumber = n.reduce((max,num) => Math.max(max,num), -Infinity)
// console.log(maxNumber);



// Question 3 – Total Price With Quantity
// Expected: 500*2 + 1000*1 + 300*3 = 2900
let cart1 = [
 {product:"Phone", price:500, qty:2},
 {product:"Laptop", price:1000, qty:1},
 {product:"Tablet", price:300, qty:3}
]
let calculateTotalPrice = cart1.reduce((acc,item) => {
    return acc + (item.price * item.qty)
},0)
// console.log(calculateTotalPrice);



// Question 4 – Get Only Names
// Expected: ["John","Alex","Mike"]
let users1 = [
 {name:"John", age:25},
 {name:"Alex", age:30},
 {name:"Mike", age:20}
]
let getNames = users1.map(user => user.name)
// console.log(getNames);



// Question 5 – Count Adults (age ≥ 18)
// Expected: 2
let people = [
 {name:"Tom", age:16},
 {name:"Anna", age:22},
 {name:"Bob", age:19}
]
let counts = 0
people.forEach(user => {
    if(user.age >= 18){
        counts++
    }
})
// console.log(counts);









// Question:
// Get names of active users only
// Expected: ["John","Mike"]

let users2 = [
 {name:"John", age:25, active:true},
 {name:"Alex", age:30, active:false},
 {name:"Mike", age:20, active:true}
]
let getUserNames = users2
.filter(user => user.active === true)
.map(user => user.name)
// console.log(getUserNames);



// Expected output:
// {
//   25: ["John","Mike"],
//   30: ["Alex","Sara"]
// }
// (Hint: reduce())

let users4 = [
 {name:"John", age:25},
 {name:"Alex", age:30},
 {name:"Mike", age:25},
 {name:"Sara", age:30}
]
let find = users4.reduce((acc,user) => {
    // If group exist use it, if not create empty array 
    acc[user.age] = acc[user.age] || []

    // then push the name with same age (same age bala name push karo)
    acc[user.age].push(user.name)
    return acc
}, {})
// console.log(find);






// Expected output: [1,2,3,4,5,6]
let arr5 = [[1,2],[3,4],[5,6]]
let marge = arr5.flat(Infinity)
// console.log(marge);
// OR 
let usingReduce = arr5.reduce((a,b) => a.concat(b), [])
// console.log(usingReduce);






// Expected: 3
let makes = [1,2,2,3,3,3,4]
let count3 = 0
for(let n of makes){
    if(n === 3){
        count3++
    }
}
// console.log(count3);
// OR 
let appear = makes.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1
    return acc
}, {})
let accessOnePertiqularValue = appear["3"]
// console.log(appear);
// console.log(accessOnePertiqularValue);  // ********* Really very important



let fruits = ["apple","banana","apple","mango","banana","apple"]

let fruitsCount = fruits.reduce((acc,curr) => {
    acc[curr] = (acc[curr] || 0) + 1
    return acc
}, {})
// console.log(fruitsCount);





let anotherTask = [5,5,5,6,6,7,8,8]
let again = anotherTask.reduce((acc,curr) => {
    acc[curr] = (acc[curr] || 0) + 1
    return acc
}, {})
// console.log(again);






// Using reduce only, create this result:
// {
    //  even:[2,4,6],
    //  odd:[1,3,5]
    // }
let another = [1,2,3,4,5,6]
let gino = another.reduce((acc,curr) => {
    let oddEven = curr % 2 === 0 ? "Even" : "Odd"
        acc[oddEven] = acc[oddEven] || []
        acc[oddEven].push(curr)
        return acc
    }, {})
// console.log(gino);