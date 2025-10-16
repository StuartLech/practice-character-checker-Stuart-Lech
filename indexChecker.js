const readline = require("readline-sync");
let userWord = readline.question("type a word or sentence: ");
console.log("Your chose phrase was: " + userWord + '.');
let userIndex = readline.question("Next pick an index: ");
userIndex = Number(userIndex);
console.log("Your output at index " + userIndex + " is " + userWord[userIndex] + '.');