// 🗓️ Month 2 – JavaScript Core
// 📅 Day 33 – Conditional Statements (Decision Making)

// 🎯 Today’s Goal
// 01. By end of today, you must:
// 02. Understand if
// 03. Understand if...else
// 04. Understand else if
// 05. Understand switch
// 06. Use logical operators inside conditions
// 07. Write small decision-based program01


// 1️⃣ Check if a number is positive, negative, or zero.
// let n = Number(prompt(`Enter a number...`))
let n = 3
if(n > 0){
    console.log("Positive");
} else if(n < 0){
    console.log("Negative");
} else{
    console.log("Zero");
}



// 2️⃣ Check if a number is even or odd.
let n1 = "avc"
if(typeof n1 !== 'number'){    // agar n1 ka type number nehi he to wo use control karega
    console.log("Please enter a valid number!");
} else if(n1 % 2 === 0){
    console.log(`${n1} is Even`);
} else{
    console.log(`${n1} is Odd`);
}



// 3️⃣ Create login check:
// III. If both match → "Login successful"
// IV. Else → "Invalid credentials01. 

// let username = prompt("Enter userName...")
// let password = prompt('Enter password...')
let username = "admin"
let password = "1234"
if(username === "admin" && password === "1234"){
    console.log("Login successful");
} else{
    console.log("Invalid credentials01");
}



// 4️⃣ Rewrite even/odd program using switch (challenge).
let n2 = 0
switch(true){
    case (n2 % 2 === 0):
        console.log(`${n2} is Even`);
        break;
    case (n2 % 2 === 1):
        console.log(`${n2} is Odd`);
        break;
    default:
        console.log(`${n2} is not an integer!`);
}