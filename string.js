let str = "A brown fox jumps over the lazy dog.";
let name1 = "Alice";
let name2 = "Bob";
let name3 = "Charlie";

console.log("Concatenated string:", name1 + " " + name2 + " " + name3); 
console.log(`Hello, ${name1}, ${name2}, and ${name3}!`); // Using template literals for string interpolation

console.log("Length of the string:", str.length); // Length of the string
console.log("Character at index 5:", str.charAt(5)); // Character at index 5
console.log("Substring from index 2 to 9:", str.substring(2, 9)); // Substring from index 2 to 9
console.log("Index of 'fox':", str.indexOf("fox")); // Index of the first occurrence of "fox"
console.log("String in uppercase:", str.toUpperCase()); // String in uppercase
console.log("String in lowercase:", str.toLowerCase()); // String in lowercase
console.log("String starts with 'A brown':", str.startsWith("A brown")); // Check if string starts with "A brown"
console.log("String ends with 'dog.':", str.endsWith("dog.")); // Check if string ends with "dog."
console.log("String includes 'lazy':", str.includes('lazy')); // Check if string includes "lazy"
console.log("Replace 'lazy' with 'active':", str.replace('lazy', 'active')); // Replace "lazy" with "active"
console.log("Split the string into words:", str.split(" ")); // Split the string into an array of words
console.log("Split the string into words:", str.split(" ")); // Split the string into an array of words