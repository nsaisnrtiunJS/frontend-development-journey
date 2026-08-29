

// localStorage.setItem("test", "Hello")
// localStorage.getItem("test")
// let arr = ["A", "B"]
// let str = JSON.stringify(arr)
// console.log(str);
// console.log(typeof str);
// let arr1 = JSON.parse(str)
// console.log(arr1);
// console.log(typeof arr1);


// let task = ["study", "Code"]

// // save to localStorage
// localStorage.setItem("task", JSON.stringify(task))

// // get item 
// let get = JSON.parse(localStorage.getItem("task"))
// console.log(get);



// localStorage.setItem("msg", "Hello world!")

// let getData = localStorage.getItem("msg")
// console.log(getData);


// let arr = ["A", "B"]
// localStorage.setItem("arr", JSON.stringify(arr))
// let get = JSON.parse(localStorage.getItem("arr"))
// console.log(get);



// let city = ["city", "Kolkata"]
// localStorage.setItem("city", "Hydrabad")
// let getCity = localStorage.getItem("city")
// console.log(getCity);



// localStorage.setItem("age", "20")
// let remAge = localStorage.removeItem("age")
// console.log(remAge);



// let fruits = ["Apple", "Mango", "Banana"]
// fruits.push("Orange")
// let fruit = fruits.filter(item => item !== "Mango")
// localStorage.setItem("fruits", JSON.stringify(fruit))
// let getFruits = JSON.parse(localStorage.getItem("fruits") || [])
// console.log(getFruits);




// let user = {
//     name : "Sam",
//     age : 21
// }
// user.city = "Kolkata"
// localStorage.setItem("user", JSON.stringify(user))
// let getUser = JSON.parse(localStorage.getItem("user"))
// console.log(getUser);


// let count = document.getElementById("count");
// let incBtn = document.getElementById("incBtn");

// // 1. Initialize 'calc' from localStorage, or start at 0 if empty
// let savedValue = localStorage.getItem("calc")
// let calc = savedValue ? JSON.parse(savedValue) : 0

// count.innerText = calc

// incBtn.addEventListener("click", () => {
//     calc++
//     if(calc > 20){
//         calc = 0
//     }
//     localStorage.setItem("calc", JSON.stringify(calc))
//     count.innerText = calc
// })





let btn = document.getElementById("color")
let savedTheme = localStorage.getItem("theme")

if(savedTheme === "dark"){
    document.body.classList.add("dark")
    btn.innerText = "Light Mode"
} else{
    btn.innerText = "Dark Mode"
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark")
    let isDark = document.body.classList.contains("dark")

    if(isDark){
        localStorage.setItem("theme", "dark")
        btn.innerText = "Light Mode"
    } else{
        localStorage.setItem("theme", "light")
        btn.innerText = "Dark Mode"
    }
})