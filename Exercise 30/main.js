// function greet(name){
//     console.log("hello, ",name)
// }
// function processUserInput(callback){
//     const name = prompt("Enter your name");
//     callback(name)
// }
// processUserInput(greet)

// function operate(a, b, callback){
//     return callback(a, b)
// }

// function add(a, b){
//     return a + b;
// }
// function subtract(a, b){
//     return a - b;
// }
// console.log("addition:", operate(5, 2, add));
// console.log("substraction:", operate(5, 3, subtract));

function operate(a, b, callback){
    return callback(a, b)
}

function add(a, b){
    return a + b;
}
function subtract(a, b){
    return a - b;
}
function  multiply(a, b){
    return a * b;
}
function  divide(a, b){
    return a / b;
}

console.log("addition:", operate(5, 2, add));
console.log("substraction:", operate(5, 3, subtract));

console.log("Multiplication:", operate(6, 5, multiply));
console.log("Division:", operate(10, 5, divide));