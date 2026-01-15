const prompt = require ("prompt-sync")();
//Input two numbers from the user
let num1 = parseFloat(prompt("Enter the first number: "));
let num2 = parseFloat(prompt("Enter the second number: "));

console.log(`Before swapping: num1 = ${num1}, num2 = ${num2}`);
// Swap the numbers using a temporary variable
let temp = num1;
num1 = num2;
num2 = temp;
console.log(`After swapping: num1 = ${num1}, num2 = ${num2}`);
