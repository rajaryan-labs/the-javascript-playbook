//////////////////////////////////////////////////////
// 01. What is JavaScript?
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

JavaScript (JS) is a high-level, interpreted, and versatile programming language. 
Originally created to make web pages interactive, it is now used for almost everything:
web applications, servers, mobile apps, games, and even machine learning!

Think of the web as a house:
- HTML is the structure (walls, doors).
- CSS is the design (paint, decorations).
- JavaScript is the electricity and plumbing (making things work!).
*/

/*
======================================================
2. Why do we use it?
======================================================

We use JavaScript because:
1. Interactive Web Pages: Reacting to user clicks, typing, and mouse movements.
2. Ubiquity: It runs natively in ALL web browsers (Chrome, Firefox, Safari).
3. Full-Stack: With Node.js, you can write backend servers using the exact same language.
4. Ecosystem: It has the largest ecosystem of libraries (NPM) and frameworks (React, Angular, Vue).
*/

/*
======================================================
3. Syntax
======================================================

JavaScript syntax is heavily inspired by C and Java. 
It consists of statements, keywords, operators, and variables.
Statements are usually terminated with a semicolon (;) although it's optional in many cases due to ASI (Automatic Semicolon Insertion).
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Printing to the console
console.log("Hello, World!");

// Example 2: Simple math operation
let num1 = 10;
let num2 = 5;
let sum = num1 + num2;
console.log("The sum is:", sum);

// Example 3: Responding to a simulated event (using a basic conditional)
let userClickedButton = true;
if (userClickedButton) {
    console.log("Showing the popup menu...");
}

/*
======================================================
5. Output
======================================================

When you run this file (e.g., using `node 01-what-is-javascript.js`), the output will be:

Hello, World!
The sum is: 15
Showing the popup menu...

Explanation:
The JS engine reads the file top-to-bottom, executing the console.log statements and evaluating the variables.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Assuming JS is the same as Java. They are completely different languages! Java is strongly typed and compiled, while JS is dynamically typed and interpreted.

Correct Example:
Understanding that JS is dynamic.
let myVariable = "Hello"; // String
myVariable = 42;          // Now it's a Number! This is valid in JS.
*/

/*
======================================================
7. Best Practices
======================================================

- Always use `console.log()` to debug and understand what your code is doing.
- Write clear comments for complex logic (but don't over-comment obvious things in real projects).
- Keep your files organized.
- End your statements with semicolons (;) to avoid weird ASI bugs.
*/

/*
======================================================
8. Real-world Example
======================================================

Imagine a real-world scenario where a user submits a form, and we need to check if they entered their name.
*/

let userNameInput = "Alice"; // Simulated input

if (userNameInput !== "") {
    console.log("Welcome to our website, " + userNameInput + "!");
} else {
    console.log("Please enter your name.");
}

/*
======================================================
9. Interview Questions
======================================================

1. Q: Is JavaScript related to Java?
   A: No. The name was a marketing tactic by Netscape in the 90s to ride the wave of Java's popularity.

2. Q: Is JavaScript compiled or interpreted?
   A: It is historically interpreted, but modern engines (like V8) use "Just-In-Time" (JIT) compilation for extreme performance.

3. Q: What is the difference between client-side and server-side JavaScript?
   A: Client-side runs in the user's browser (manipulating HTML/CSS). Server-side runs on a server via Node.js (handling databases, APIs).

4. Q: Is JavaScript statically or dynamically typed?
   A: Dynamically typed. Variables are not bound to a specific data type.

5. Q: What is ECMAScript?
   A: ECMAScript is the official standard/specification that JavaScript implements.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write a `console.log` statement that prints your name.
Exercise 2: Create a variable `age`, set it to your age, and print it.
Exercise 3: Write a simple check: if `age` is over 18, print "Adult", else print "Minor".
Exercise 4: Print the result of 100 multiplied by 5.
Exercise 5: Change the value of `age` to a string (e.g., "twenty") and print it to see dynamic typing in action.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

JavaScript is the programming language of the web. It is dynamic, versatile, and runs everywhere. 
You can use it for simple UI interactions or complex backend architecture.
*/
