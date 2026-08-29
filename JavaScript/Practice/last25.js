//                  Section 7 — Real App Problems (76–90)

// 76 Calculae total likes.
// const nums = [10,20,30,40]
// console.log(nums.reduce((acc,curr) => acc + curr, 0));

// 77 Find highest score.
// console.log(nums.reduce((acc,curr) => acc > curr ? acc : curr));

// 78 Find lowest score.
// console.log(nums.reduce((acc,curr) => acc < curr ? acc : curr));

// 79 Calculate average rating.
// let total = nums.reduce((acc,curr) => acc + curr, 0)
// console.log(total / nums.length);

// 80 Count online users.
// const onlineUser = [true,false,true,true]
// One liner / pro level 
// let count = onlineUser.filter(Boolean).length

// let count = 0
// for(let online of onlineUser){
//     if(online){
//         count++
//     }
// }
// console.log(count);

// 81 Validate email contains '@'.
// function isValid(email){
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
// }
// let email = "abc@gmail.com"
// console.log(isValid(email));

// 82. Check if username already exists in array.
// function userName(users){
//     return users.includes("sarah")
// }
// let users = ["happy","sarah","mayank","david"]
// console.log(userName(users));


// 83 Generate random OTP (4 digits).
// let OTP = ""
// for(let i = 0; i <= 3; i++){
//     OTP += Math.floor(1 + Math.random() * 9)
// }
// console.log(OTP);
// Online OTP generate is 
// let OTP = Math.floor(1000 + Math.random() * 9000)
// console.log(OTP);

// 84 Count notifications.
// let notifications = [
//     'sam liked your post',
//     "Sarah liked your photo",
//     "David started following you",
//     "Mike shared a photo"
// ]
// console.log(`You have ${notifications.length} notifications`);


// 85 Remove inactive users.
// let users = ["active", "inactive", "active", "inactive", "inactive", "active"]
// let inactive = users.filter(user => user === "active")
// console.log(inactive);

// let inactive = users.reduce((acc,curr) => {
//     if(curr === "active"){
//         acc.push(curr)
//     }
//     return acc
// },[])
// console.log(inactive);

// 86 Find longest word in array.
// let words = ["happy","accumulator","pneumonoultramicroscopicsilicovolcanoconiosis", "code"]
// let longestWord = words.reduce((acc,word) => {
//     return acc.length > word.length ? acc : word
// })
// console.log(longestWord);

// 87 Find shortest word.
// let shortestWord = words.reduce((acc,word) => {
//     return acc.length < word.length ? acc : word
// })
// console.log(shortestWord);

// 88 Capitalize first letter of names.
// let names = ["sam","happy","david","sarah","ariana","bell"]
// let capFirst = names.map(name => {
//     return name.charAt(0).toUpperCase() + name.slice(1)
// })
// console.log(capFirst);

// 89 Find most frequent number.
// let numbers = [1, 2, 3, 2, 4, 2, 5, 3, 3, 3]
// let mostFrequent = numbers.reduce((acc,curr) => {
//     acc[curr] = (acc[curr] || 0) + 1
//     return acc
// }, {})
// console.log(mostFrequent);

// 90 Convert prices into discounted prices.
// let price = [1200,1400,1100,2100]
// let dis = price.map(num => (90 * num) / 100)
// console.log(dis);

//                  Section 8 — Advanced Logic (91–100)

// 91 Check if array is palindrome.
// function isPalindrome(str){
//     let lowerStr = str.toLowerCase()
//     let reverseStr = lowerStr.split('').reverse().join('')
    
//     return lowerStr === reverseStr ? "Palindrome" : "Not a palindrome"
// }
// let str = "Madam"
// Try advanced level to check palindrome 
// function isPalindrome(str){
//     let toLower = str.toLowerCase().replace(/[^a-z0-9]/g, "")
//     let rev = toLower.split('').reverse().join('')
//     return toLower === rev? "Palindrome" : "Not a Palindrome"
// }
// let str = "A man, a plan, a canal: Panama!"
// console.log(isPalindrome(str));


// 92 Find missing number.
// Example : 
// let arr = [11,12,14,15]
// let small = Math.min(...arr)
// let max = Math.max(...arr)
// let expectedSum = 0
// for(let i = small; i <= max; i++){
//     expectedSum += i
// }
// let actualSum = arr.reduce((acc,curr) => acc + curr, 0)
// let missingNumber = expectedSum - actualSum
// console.log(missingNumber);



// 93 Find pairs that sum to 10.    // **** Need to solve this *****

// 94 Remove falsy values.
// let values = [0,false,null,5,"hi"]
// let truthyVal = values.filter(val => !val === false)
// console.log(truthyVal);


// 95 Count unique values.
// let arr = [1, 2, 2, 3, 4, 4, 5]
// let uniqueVal = arr.filter((val,index) => {
//     return arr.indexOf(val) === index
// })
// console.log(uniqueVal);
// OR 
// let unique = [...new Set(arr)]
// console.log(unique);

// 96 Find duplicate elements.
// let nums = [1,2,3,2,1,4,6,3]
// let freqVal = nums.reduce((acc,curr) => {
//     acc[curr] = acc[curr] || []  // agr acc me curr val he to push karo otherwise create new array and then push that to a new array
//     acc[curr].push(curr)   // here every new array will be pushed
//     return acc    // return array of object
// },{}) 

// let uniqueVal = Object.values(freqVal)
// .filter(arr => arr.length > 1)   // idhar arr har ek indivisual array he, agar 1 se bada he to create new array
// .map(arr => arr[0])  // array me pehla item ko new array me push karo
// console.log(uniqueVal);


// 97 Chunk array into groups of 2.
// Expected → [[1,2],[3,4]]
// function chunkArray(arr){
//     let result = []
//     for(let i = 0; i < arr.length; i += 2){  // every time it increase +2 
//         result.push(arr.slice(i, i + 2))  // jo original array he usme slice use karke ek ek indivisual array create karta he jo ki 1 pair hoga [[1,2],[3,4]] like this
//     }
//     return result
// }
// let arr = [1,2,3,4,5]
// console.log(chunkArray(arr));


// 98 Shuffle array randomly.
// let arr = [1,2,3,4];

// for (let i = arr.length - 1; i > 0; i--) {
//   let random = Math.floor(Math.random() * (i + 1));
//   [arr[i], arr[random]] = [arr[random], arr[i]];
// }

// console.log(arr);

// 99 Find intersection of arrays.
// function intersection(arr1, arr2) {
//   let set2 = new Set(arr2);

//   return [...new Set(arr1)].filter(num => set2.has(num));
// }

// 100 Find difference between arrays.
// function difference(arr1, arr2) {
//   let set1 = new Set(arr1);
//   let set2 = new Set(arr2);

//   let result = [];

//   for (let num of set1) {
//     if (!set2.has(num)) {
//       result.push(num);
//     }
//   }

//   for (let num of set2) {
//     if (!set1.has(num)) {
//       result.push(num);
//     }
//   }

//   return result;
// }

// OR 
// function difference(arr1, arr2) {
//   return [
//     ...arr1.filter(num => !arr2.includes(num)),
//     ...arr2.filter(num => !arr1.includes(num))
//   ];
// }