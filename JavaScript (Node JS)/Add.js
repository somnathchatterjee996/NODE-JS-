//Import Prompt Sync:
const prompt=require("prompt-sync")();

//Get input from user:
let num1=prompt("Enter first number: ");
let num2=prompt("Enter second number: ");

//Convert strings to numbers:
num1=Number(num1);
num2=Number(num2);

//Add numbers:
let sum=num1+num2;

//Display result:
console.log("The sum is: "+sum);