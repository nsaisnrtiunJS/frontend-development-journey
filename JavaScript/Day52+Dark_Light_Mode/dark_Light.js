
// 📅 Day 52 — Project 2: Dark / Light Mode
// This is a very common real-world feature used in almost every modern app.


let btn = document.getElementById("btn")
let savedTheme = localStorage.getItem("theme")

if(savedTheme === "dark"){
    document.body.classList.add("dark")
    btn.textContent = "Light Mode"
} else{
    btn.textContent = "Dark Mode"
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark")
    let isDark = document.body.classList.contains("dark")

    if(isDark){
        localStorage.setItem("theme", "dark")
        btn.textContent = "Light Mode"
    } else {
        localStorage.setItem("theme", "light")
        btn.textContent = "Dark Mode"
    }
})