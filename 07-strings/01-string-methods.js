//////////////////////////////////////////////////////
// 01. String Methods
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Strings (text) in JavaScript are Primitives, but when you try to use a method on them,
JavaScript automatically temporarily wraps them in an Object wrapper.
This gives you access to a huge library of built-in String Methods to manipulate text.
*/

/*
======================================================
2. Why do we use it?
======================================================

We use string methods to format user input, search for keywords in paragraphs, 
extract parts of a string, or clean up messy data (like removing accidental spaces).
*/

/*
======================================================
3. Syntax
======================================================

string.methodName(arguments);
*/

/*
======================================================
4. Examples
======================================================
*/

const text = "  Hello JavaScript World!  ";

// 1. Length (This is a property, not a method, so no `()`)
console.log("Length:", text.length);

// 2. trim() - Removes whitespace from both ends
const cleaned = text.trim();
console.log("Trimmed:", cleaned); // "Hello JavaScript World!"

// 3. toUpperCase() & toLowerCase()
console.log("Upper:", cleaned.toUpperCase()); // "HELLO JAVASCRIPT WORLD!"

// 4. indexOf() & includes() - Searching
console.log("Index of 'Java':", cleaned.indexOf("Java")); // 6
console.log("Includes 'Python'?:", cleaned.includes("Python")); // false

// 5. slice() - Extracting a part of a string (Start index, End index)
// End index is NOT included.
const sliced = cleaned.slice(0, 5); 
console.log("Sliced (0-5):", sliced); // "Hello"

// 6. replace() & replaceAll()
const newText = cleaned.replace("World", "Universe");
console.log("Replaced:", newText); // "Hello JavaScript Universe!"

// 7. split() - Turns a string into an Array!
const wordsArray = cleaned.split(" ");
console.log("Split by space:", wordsArray); // [ 'Hello', 'JavaScript', 'World!' ]

/*
======================================================
5. Output
======================================================

Length: 27
Trimmed: Hello JavaScript World!
Upper: HELLO JAVASCRIPT WORLD!
Index of 'Java': 6
Includes 'Python'?: false
Sliced (0-5): Hello
Replaced: Hello JavaScript Universe!
Split by space: [ 'Hello', 'JavaScript', 'World!' ]
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Thinking string methods change the original string.
let myString = "hello";
myString.toUpperCase(); 
console.log(myString); // Still "hello"!

Correct Example:
Strings are IMMUTABLE (cannot be changed). Methods return a NEW string.
let myString = "hello";
myString = myString.toUpperCase(); // You must reassign it.
*/

/*
======================================================
7. Best Practices
======================================================

- Always use `.trim()` on form inputs (like emails) to remove accidental spaces typed by users.
- When comparing two strings to see if they match, convert both to `.toLowerCase()` first to make the check case-insensitive.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Sanitizing a user's login email
const userInputEmail = "   JohnDoe@EXAMPLE.com   ";

// We can chain methods together!
const sanitizedEmail = userInputEmail.trim().toLowerCase();

console.log("Original input:", userInputEmail);
console.log("Ready for database:", sanitizedEmail); // johndoe@example.com


/*
======================================================
9. Interview Questions
======================================================

1. Q: Are strings mutable in JavaScript?
   A: No. Primitive strings cannot be changed. You can only create new strings based on the old ones.

2. Q: What is the difference between `.slice()` and `.substring()`?
   A: They are very similar, but `.slice()` accepts negative indexes (which count backwards from the end of the string). `.substring()` treats negative numbers as 0.

3. Q: How do you check if a string starts with a specific word?
   A: Using the `.startsWith("word")` method.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a string `msg = "I love debugging"`.
Exercise 2: Use `.replace()` to change "debugging" to "coding".
Exercise 3: Use `.toUpperCase()` to make the whole string uppercase.
Exercise 4: Use `.split(" ")` to turn it into an array of words.
Exercise 5: Chain them all together into one line of code!

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

String methods allow you to search, slice, format, and manipulate text easily.
Remember that strings are immutable, so you must save the returned value to a variable!
*/
