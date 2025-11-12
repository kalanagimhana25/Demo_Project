console.log("js loaded!!")
// const c = 5; 
// console.log(c);
// function letvalue(){
//     var a = 2;
//     let b = 3;
//     console.log(a);
//     console.log(b);
// }
// letvalue();
//we can access var even when it is in a scope,not a functiion,
//So normaly we don't use var for variables
// {
//     var x = 20;
    
// }
// console.log(x);
// x = "saman";
// console.log(x);

//DATA TYPES
// let a = 10;
// let b = "Amal";
// let c = true;
// let d = null;
// let e; 
// let f = {"name":"Kalana","age":20}

// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof c);
// console.log(typeof d);
// console.log(typeof e);
// console.log(typeof fj);
// console.log("kln");
let heading = document.getElementById("greet_message");

let userName = document.getElementById("greet_message");

function setUserName(){
    console.log("Saman");
    heading.innerText += " "+userName.value;
}