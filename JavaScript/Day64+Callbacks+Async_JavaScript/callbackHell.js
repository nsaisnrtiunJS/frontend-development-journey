
// What is Callback Hell 
// Callback hell is too many nested callback inside callback. 
// Problem with callback hell is :-
// 01. Hard to read,  02. Hard to debug,  and 03. Hard to manage 


// setTimeout(() => {
//     console.log("First step ");
//     setTimeout(() => {
//         console.log("Second step");
//         setTimeout(() => {
//             console.log("Third step");
//         }, 1000)
//     }, 1000)
// }, 1000)



// **** Why it's called Callback hell. see real life example 
loginUser("Sam", function(user){
    console.log("User logged in");
    getProfile(user, function(profile){
        console.log("Profile loaded");
        getPost(profile, function(posts){
        console.log("User post loaded");
        getComments(posts, function(comments){
            displayComments(comments, function(){
                console.log("All done");
            })
        })
    })
    })
})