
// 📅 Day 42 – Objects Advanced

const user = {
  name: "Ali",
  age: 25,
  city: "Delhi"
};
// Object.keys() used to print all keys (jo ek array ke andar store hoga) which is inside an object
// console.log(Object.keys(user));

// Object.keys() used to print (jo ek array ke andar store hoga) all values which is inside an object 
// console.log(Object.values(user));

// Object.entries() used when we need every key-value inside an array in that case we use this method
// console.log(Object.entries(user));

// for-in loop used to access key-value of an object. most of the time use to access for-in loop 
for(let key in user){
    // console.log(`${key} : ${user[key]}`);
}

// Object destructuring 
let {name,city} = user
// console.log(name,city);

// 6️⃣ Spread Operator with Objects
// Used to copy or merge objects.
let newUser = {...user, pin : 30283}
// console.log(newUser);






//           🧠 Practice Problems (Day 42)
// Tell the output.
// Question 1
const obj = {
  a: 1,
  b: 2
};
// console.log(Object.keys(obj));
// Output => [a,b]




//                        Question 2
const obj1 = {
  x: 10,
  y: 20
};
// console.log(Object.values(obj));
// Output => [10, 20]




//                         Question 3
const obj2 = {
  name: "Sam",
  age: 21
};

for (let key in obj) {
//   console.log(obj[key]);
}
// Output => "Sam", 21




//                      Question 4
const user1 = {
  nam: "Ali",
  age: 25
};
const { nam } = user1;
// console.log(nam);
// Output => "Ali"




//                      Question 5 (Spread Operator)
const obj3 = { a: 1 };
const obj4 = { ...obj3, b: 2 };
console.log(obj4);
// Output => {a : 1, b : 2}