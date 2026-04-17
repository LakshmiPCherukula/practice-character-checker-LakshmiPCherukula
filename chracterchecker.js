const input = require('readline-sync');
let userPhrase = input.question("Enter a word ");
let index = input.question('enter an index to check ');
let character = userPhrase[index];
console.log(`The character at index ${index} is: ${character}`);
