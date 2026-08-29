
// Problem 1
// You have product prices:
// Write code to calculate the total price.
// let productPrice = [200, 450, 300, 150]
// let total = productPrice.reduce((acc,curr) => acc + curr,0)
// console.log(total);



// Problem 2
// Write a function:
// Return true if the number is even, otherwise false.

// function isEven(num){
//     return num % 2 === 0 ? "even" : false
// }
// console.log(isEven(2));



// Problem 3
// From this array, print only numbers greater than 50:
// let fil = [10, 60, 30, 80, 25, 90]
// let filt = fil.filter(num => num > 50)
// console.log(filt);



// Problem 4
// Reverse this array without using .reverse()
// let rev = [1,2,3,4,5]
// let empty = []
// for(let i = rev.length - 1; i >= 0; i--){
//     empty.push(rev[i])
// }
// console.log(empty);
// console.log(rev.reverse());



// Problem 5
// Remove duplicate numbers:
// let sameNum = [1,2,2,3,4,4,5]
// console.log([...new Set(sameNum)]);

// let check = sameNum.filter((num, index) => {
//     return sameNum.indexOf(num) === index
// })
// console.log(check);

// let removeDulicate = sameNum.reduce((acc,curr) => {
//     if(!acc.includes(curr)){
//         acc.push(curr)
//     }
//     return acc
// }, [])
// console.log(removeDulicate);