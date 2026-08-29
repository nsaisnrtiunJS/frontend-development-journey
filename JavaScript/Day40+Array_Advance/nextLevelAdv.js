

// Using reduce, convert it to:
// {
//  25:["John","Mike"],
//  30:["Alex","Sara"],
//  35:["Tom"]
// }

// This is called Cumulative Sum / Running Sum
let persons = [
 {name:"John", age:25},
 {name:"Alex", age:30},
 {name:"Mike", age:25},
 {name:"Sara", age:30},
 {name:"Tom", age:35}
]
let getUsers = persons.reduce((acc,curr) => {
    acc[curr.age] = acc[curr.age] || []
    acc[curr.age].push(curr.name)
    return acc
}, {})
console.log(getUsers);