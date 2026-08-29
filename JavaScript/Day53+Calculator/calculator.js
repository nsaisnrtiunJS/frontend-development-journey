// 📅 Day 53 — Project 3: Calculator App

let display = document.getElementById("display")
let btns = document.getElementById("btns")
// let backSpace = document.getElementById("backSpace")

    let operators = ["+","-","*","/"]


btns.addEventListener("click", (e) => {

    // ye if ensure karega ki agar aap koi space par click kare except buttons to koi error or crash nehi hoga 
    if(e.target.tagName !== "BUTTON") return;

    let lastChar = display.value.slice(-1)

    let value = e.target.innerText;

    if(display.value === "Error"){
        display.value = ""
    }
    
    // agar koi "C" click kare to instantly pura display clear ho jayega 
    if(value === "C"){
        display.value = ""
    }
    // This if statement, ensure karega ki user user continuously 1 se jyada operator user nhi kar payega. for example:- 2++ like this
    else if(operators.includes(value) && operators.includes(lastChar)){
        display.value = display.value.slice(0,-1) + value;
    }

    // 👉 If display is empty and user presses = → don’t crash
    else if(value === "="){

        if(display.value === "") return;
        // This if statement, agar user (2 + 3 -) aisa kuch input calculate karna chaye to error na de 
        // if(operators.includes(lastChar)) return;

        // agar user (2 + 3 -) aisa calculation karo to "Error" show karega otherwise proper calculation hoga 
        try{
            let result = eval(display.value)
            if(Number.isInteger(result)){
                display.value = result
            } else{
                display.value = result.toFixed(2)
            }
        } catch{
            display.value = "Error"
        }
    } 
    //  This else if statement, every time user click on backSpace btn it removes one string 
    else if(value === "<"){
        display.value = display.value.slice(0,-1)
    }
    else{
        // this if statement prevent value for example =  "+2/-3"  (in simple aap koi vi numeric value se pehle operator add nhi kar sakte ho)
        if(operators.includes(value) && display.value === "") return;
        display.value += value
    }
})

