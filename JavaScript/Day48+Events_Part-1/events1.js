
// 🧠 Problem 1 — Button Click Counter
// Task:
// 01. Create a button
// 02. When clicked → increase count
// 03. Show count on screen
// Expected Behavior:
// Click → 1  
// Click → 2  
// Click → 3

// 👉 Hint:
// Use addEventListener
// Use a variable count
let display = document.getElementById("display")
let decBtn = document.getElementById("decBtn")
let incBtn = document.getElementById("incBtn")
let resetBtn = document.getElementById("resetBtn")
let count = 0

decBtn.addEventListener("click", ()=> {
    count--;
    display.innerText = count;
})

resetBtn.addEventListener("click", ()=> {
    count = 0;
    display.innerText = count;
})

incBtn.addEventListener("click", ()=> {
    count++;
    display.innerText = count;
})




// 🧠 Problem 2 — Change Text on Click
// Task:
// 01. Create a <h1> and a button
// 02. When button is clicked → change text
// Example:
// Before → Hello  
// After click → Welcome Samiul
let text = document.getElementById("text")
let changeColor = document.getElementById("changeColor")
changeColor.addEventListener("click", () => {
    text.innerText = "Welcome Sam"
    text.style.color = "red"
})





// 🧠 Problem 3 — Input Live Display
// Task:
// 01. Create an <input>
// 02. Whatever user types → show it in <p>
// Example:
// Input: Samiul  
// Output: Samiul

// 👉 Hint:
// Use event:
// input
let liveInput = document.getElementById("liveInput")
let liveDisplay = document.getElementById("liveDisplay")

liveInput.addEventListener("input", (event) => {
    liveDisplay.innerText = event.target.value;
})






// 🧠 Problem 4 — Add Item to List
// Task:
// 01. Input + Button
// 02. When user types and clicks button → add item to list
// Example:
// Input: Apple → Click → List shows "Apple"
// 👉 You already saw this logic yesterday — now try yourself.
let enterText = document.getElementById("enterText")
let add = document.getElementById("add")
let lists = document.getElementById("lists")
let clearAll = document.getElementById("clearAll")   //  button

       

add.addEventListener("click", () => {
    let text = enterText.value.trim();

    

    if(text != ""){    // If I don't use if area then it will add empty string to list item too.

        // Get all current list items 
        let existingItem = lists.querySelectorAll("li")
        let isDuplicate = false;

        // Check all list item to check is there any same item exists or not 
        existingItem.forEach((item) => {
            if(item.textContent.toLowerCase() === text.toLowerCase()){
                isDuplicate = true;
            }
        })

        if(isDuplicate){
            alert("This item is exist in the lists!")
        } else{
            // add lists 
        const li = document.createElement("li")
        li.textContent = text

// 🧠 Problem 5 — Remove Item on Click
// Task:
// When user clicks a list item → remove it
// 👉 This is real To-Do app behavior.
        li.addEventListener("dblclick", () => {
            li.remove();
        })

        // add li inside ul 
        lists.appendChild(li)

        // empty input after submit the list 
        enterText.value = ""
        }

        // add lists 
        // const li = document.createElement("li")
        // li.textContent = text;

// 🧠 Problem 5 — Remove Item on Click
// Task:
// When user clicks a list item → remove it
// 👉 This is real To-Do app behavior.
        // li.addEventListener("dblclick", () => {
        //     li.remove();
        // })

        // add li inside ul 
        // lists.appendChild(li)

        // empty input after submit the list 
        // enterText.value = ""
    }
})

// If someone wants to add multiple elements with same name, in that case system auto stops to add that element which is already exist in that To-Do lists 


// *****   This is also relate to above questions   *****
// 🧠 Test 3 — Remove All Items
// You made:
// 👉 Click item → remove it (✅ already done)
// Now requirement:
// 👉 Add a button “Clear All”// 👉 When clicked → remove ALL list items
// Question:
// How will you do this?
// let clearAll = document.getElementById("clearAll")
clearAll.addEventListener("click", () => {
    lists.innerHTML = ""
})







// 🧠 Problem 6 (🔥 Slightly Challenging)
// Task:
// Button → "Toggle Dark Mode"
// When clicked:
// background → black
// text → white
// Click again → back to normal
// 👉 Hint:
// Use:
// classList.toggle()
let colorBtn = document.getElementById("colorBtn")
colorBtn.addEventListener("click", () => {
    document.body.classList.toggle("active-bg")
})