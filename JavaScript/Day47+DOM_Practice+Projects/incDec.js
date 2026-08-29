
let count = 0

let display = document.getElementById("display")
let incBtn = document.getElementById("incBtn")
let decBtn = document.getElementById("decBtn")
let reset = document.getElementById("reset")

incBtn.addEventListener("click", ()=> {
    count++;
    display.innerText = count;
})

decBtn.addEventListener("click", ()=> {
    count--;
    display.innerText = count
})

reset.addEventListener("click", () => {
    count = 0
    display.innerText = count
})
