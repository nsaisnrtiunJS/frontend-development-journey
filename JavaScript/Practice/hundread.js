
// 🔥 100 JavaScript Developer Problems
 
//                  Section 3 — Loops (21–30)
// 21 Print numbers 1 → 20.
// for(let i = 1; i <= 20; i++){
//     console.log(i);
// }

// 22 Print even numbers 1 → 50.
// for(let i = 1; i <= 50; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }

// 23 Print odd numbers 1 → 50.
// for(let i = 1; i <= 50; i++){
//     if(i % 2 === 1){
//         console.log(i);
//     }
// }

// 24 Calculate sum of numbers 1 → 100.
// let sum5 = 0
// for(let i = 1; i <= 100; i++){
//     sum5 += i
// }
// console.log(sum5);

// 25 Print multiplication table of 7.
// for(let i = 1; i <= 10; i++){
//     let table = i * 7
//     console.log(table);
// }

// 26 Count numbers divisible by 3 between 1 → 100.
// let count5 = 0
// for(let i = 1; i <= 100; i++){
//     if(i % 3 === 0){
//         count5++
//     }
// }
// console.log(count5);

// 27 Reverse a number.
// let n5 = 1234
// let nToStr = n5.toString()
// let strEmpty = ""
// for(let i = nToStr.length - 1; i >= 0; i--){
//     strEmpty += nToStr[i]
// }
// console.log(Number(strEmpty));

// 28 Calculate factorial of a number.
// let total5 = 1
// for(let i = 1; i <= 5; i++){
//     total5 *= i
// }
// console.log(total5);

// 29 Count digits in a number.
// let n6 = 123456
// let makestr = n6.toString()
// let count6 = 0
// for(let i = 1; i <= makestr.length; i++){
//     count6++
// }
// console.log(count6);

// 30 Find sum of digits.
// function sumDigits(n){
//     let sum = 0
//     n = Math.abs(n)
//     while(n > 0){
//         sum += n % 10;
//         n = Math.floor(n/10)
//     }
//     return sum
// }
// console.log(sumDigits(123));
// console.log(sumDigits(40400));
// console.log(sumDigits(-102));









//                          Section 4 — Functions (31–40)
// 40 Function to count vowels in string.

// let str = "Hello world harry nice to meet you buddy"
// let lower = str.toLocaleLowerCase()
// let vowels = "aeiou"
// let count5 = 0
// for(let i = 0; i< lower.length; i++){
//     if(vowels.includes(lower[i])){
//         count5++
//     }
// }
// console.log(count5);









//                        Section 5 — Arrays Basics (41–55)

// 41 Create array of 5 fruits.
// let fruits5 = ["apple","banana","orange","litchi","papaya"]

// 42 Print first and last element.
// let first = fruits5[0]
// let last = fruits5[fruits5.length - 1]
// console.log(first);
// console.log(last);

// 43 Add "Mango" to array.
// fruits5.push("Mango")

// 44 Remove last element.
// fruits5.pop()

// 45 Remove first element.
// fruits5.shift()

// 46 Print array length.
// let arLength = fruits5.length
// console.log(arLength);

// 47 Loop through array and print elements.
// for(let fruit of fruits5){
//     console.log(fruit);
// }

// 48 Find largest number in array.
// let arr5 = [1,2,3,4,5]
// console.log(Math.max(...arr5));

// 49 Find smallest number in array.
// let small = arr5.reduce((a,b) => a < b ? a : b)
// console.log(small);

// 50 Calculate sum of array numbers.
// let sum5 =  arr5.reduce((a,b) => a + b, 0)
// console.log(sum5);

// 51 Calculate average of array numbers.
// let avg = arr5.reduce((a,b) => a + b, 0)
// console.log(avg / arr5.length);

// 52 Reverse an array without .reverse().
// let rev5 = arr5.reduce((acc,curr) => [curr, ...acc], [])
// console.log(rev5);

// 53 Remove duplicate elements.
// let arr6 = [1,2,2,2,1,4,5,5,4,3]
// let duplicate1 = [...new Set(arr6)]
// console.log(duplicate1);
// let duplicate = arr6.filter((n,index) => {
//     return arr6.indexOf(n) === index
// })
// console.log(duplicate);

// 54 Check if array contains a value.
// if(arr5.includes(3)){
//     console.log(true);
// }

// 55 Sort array ascending order.
// let arr5 = [3,2,6,8,1]
// let makes = arr5.sort((a,b) => a - b)
// console.log(makes);















//                     Section 6 — Array Logic (Real Projects) (56–75)
// 56 Filter numbers greater than 50.
let arr5 = [85,43,-78,112,25,-49,90]
// let filt1 = arr5.filter(n => n > 50)
// console.log(filt1);

// 57 Filter even numbers.
// let even1 = arr5.filter(n => n % 2 === 0)
// console.log(even1);

// 58 Convert array of strings to uppercase.
let fruits5 = ["apple","banana","orange","kiwi","papaya"]
// let upper = fruits5.map(word => word.toUpperCase())
// console.log(upper);

// 59 Convert numbers array into squared numbers.
// let sqr = arr5.map(n => n * n)
// console.log(sqr);

// 60 Add 10 to every number in array.
// let add10 = arr5.map(n => n + 10)
// console.log(add10);

// 61 Find total cart value.
let cartValue1 = [200,500,300]
// let totalCart = cartValue1.reduce((a,b) => a+b, 0)
// console.log(totalCart);

// 62 Add 18% GST to prices.
// let addGst = totalCart * 118 / 100
// console.log(addGst);

// 63 Count how many numbers > 100.
// let count5 = 0
// let dekhte = arr5.reduce((a,b) => {
//     if(b > 100){
//         count5++
//     }
//     return count5
// })
// console.log(dekhte);


// 64 Find second largest number.
// let second = cartValue1.sort((a,b) => a - b)
// let nowSecond = second.length - 2
// console.log(cartValue1[nowSecond]);

// 65 Merge two arrays.
// let merge2 = [...arr5, ...cartValue1]
// console.log(merge2);

// 66 Remove negative numbers.
// let remNeg = arr5.filter(n => n > 0)
// console.log(remNeg);


// 67 Count occurrences of a number.
let multiTime = [1,2,2,4,4,3,4]   //  dekhna he
// let kitniBar = multiTime.filter((n,index) => {
//     multiTime[index] === (multiTime[index] || 0)+1
//     multiTime[index].push(n)
//     return multiTime
// })
// console.log(kitniBar);

// 68 Find index of element.
// let fruitss = ["apple","banana","orange"]
// let index = fruitss.indexOf("banana")
// console.log(index);

// 69 Replace "bad" word with "good" in array.
// let emotions = ["bad", "ugly", "beautiful"]
// let replce = emotions.splice(0,1,"good")
// console.log(emotions);
// console.log(replce);   // it shows which one deleted

// 70 Convert string array into comma separated string.
// let fruitss = ["apple","banana","orange"]
// let jon = fruitss.join(', ')
// console.log(jon);

// 71 Flatten nested array.
// let ar6 = [1,[2,3],[4]]
// let merge = ar6.flat(Infinity)
// console.log(merge);

// 72 Group numbers into even and odd arrays.
// let = ar6 = [1,2,3,4,5,6]
// let separate = ar6.reduce((acc,n) => {
//     let oddEven = (n % 2 === 0) ? "odd" : "even"
//     acc[oddEven] = acc[oddEven] || []
//     acc[oddEven].push(n)
//     return acc;
// }, {})
// console.log(separate);

// 73 Find common elements in two arrays.
// let names1 = ["happy", "joy", "beauty", "glow"]
// let names2 = ["glam", "glow", "happy", "bright"]
// let newAr = []
// for(let name of names1){
//     if(names2.includes(name)){
//         newAr.push(name)
//     }
// }
// console.log(newAr);

// shortest way to get similar elements 
// let sameName = names1.filter(name => names2.includes(name))
// console.log(sameName);


// 74 Rotate array left.
// const str5 = ["a", "b", "c", "d"]
// let k = 1; 
// let rotated = [...str5.slice(k), ...str5.slice(0,k)]
// console.log(rotated);

// let rem = letter.shift()
// letter.push(rem)
// console.log(letter);

// 75 Rotate array right.
// const str5 = ["a", "b", "c", "d"]
// const remLast = str5.pop()
// str5.unshift(remLast)
// console.log(str5);