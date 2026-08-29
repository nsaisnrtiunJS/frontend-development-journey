
//            🚀 Day 39 – Arrays Core

// 1️⃣ What is an Array?
// An array is a collection of multiple values stored in one variable.




// 🧠 Practice Questions
// Tell the output.
//                       Question 1
const arr = [1,2,3];
arr.push(4);
console.log(arr);
// Output => [1,2,3,4]



//                       Question 2
const arr1 = [10,20,30,40];
arr1.pop();
console.log(arr1.length);
// Output => length will be 3



//                       Question 3
const arr2 = [5,6,7,8];
const result = arr2.slice(1,3);
console.log(result);
// Output => [6,7]   // Original array will not changed



//                       Question 4
const arr3 = [1,2,3,4];
arr3.splice(1,2);
console.log(arr3);
// Output => [1,4]   // It will change original array




////////  Let's start Array Loop from here  ////////////

// 🧠 Practice (Day 39 Part 2)
// Tell the output.
// Question 1
const ar = [3, 6, 9];
for (const num of ar) {
  console.log(num);
}
// Output => 3,6,9  // all print in next line



// Question 2
const ar1 = [2, 4, 6];
ar1.forEach(num => {
  console.log(num + 1);
});
// Output => 3,5,7   // all print in next line



//                        Question 3
const ar2 = [10, 20, 30];
for (let i = 0; i < ar2.length; i++) {
  console.log(ar2[i]);
}
// Output => 10,20,30  in new line 



//                        Question 4
const ar3 = [5, 10];

ar3.forEach((value, index) => {
  console.log(index);
});
Output => 0, 1