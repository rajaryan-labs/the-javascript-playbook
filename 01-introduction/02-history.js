//////////////////////////////////////////////////////
// 02. History of JavaScript
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

The history of JavaScript explains how it evolved from a rushed 10-day project into 
the most popular programming language in the world.
It was created by Brendan Eich in 1995 while he was working at Netscape Communications.
*/

/*
======================================================
2. Why do we use it? (Why care about the history?)
======================================================

Understanding the history helps you understand:
- Why certain weird quirks exist in the language (like `typeof null === "object"`).
- Why there are old ways and new ways of writing JS (var vs let/const).
- What ECMAScript (ES6, ES2025) means when you read documentation.
*/

/*
======================================================
3. Syntax (Evolution Example)
======================================================

Old syntax (ES5 and earlier) relied heavily on `var` and function-based callbacks.
Modern syntax (ES6+) uses `let/const`, Arrow Functions, and Promises/Async Await.
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: The old way (1995 - 2015)
var oldGreeting = "Hello from the 90s";
function sayOldGreeting() {
    console.log(oldGreeting);
}
sayOldGreeting();

// Example 2: The modern way (ES6 / 2015 onwards)
const modernGreeting = "Hello from modern JS";
const sayModernGreeting = () => {
    console.log(modernGreeting);
};
sayModernGreeting();

/*
======================================================
5. Output
======================================================

Hello from the 90s
Hello from modern JS

Explanation:
Both snippets achieve the same result, but the modern way provides better scoping and a cleaner syntax.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Confusing JavaScript with ECMAScript. 

Correct Example:
Understanding that JavaScript is the language we code in, and ECMAScript (ES) is the official rulebook/specification that JS follows. (e.g., ES6 is the 6th edition of the rulebook).
*/

/*
======================================================
7. Best Practices
======================================================

- Stop using `var`. It is historically kept for backwards compatibility, but `let` and `const` are safer.
- Keep up with modern ECMAScript features (ES6+). Browsers auto-update, so modern JS is widely supported.
*/

/*
======================================================
8. Real-world Example
======================================================

A real-world scenario of dealing with history is "polyfills".
If you use a brand new feature in JS, an older browser might not understand it.
Developers use tools like Babel to convert modern JS back into older JS so it runs everywhere.
*/

// Imagine this is a brand new feature from ES2024:
const array = [1, 2, 3, 4];
const lastItem = array.at(-1); // Modern way to get last item
console.log("Last item is:", lastItem);

// An older browser would crash here, so we used to write:
var oldLastItem = array[array.length - 1]; 
console.log("Old last item is:", oldLastItem);


/*
======================================================
9. Interview Questions
======================================================

1. Q: Who created JavaScript and how long did it take?
   A: Brendan Eich, and he created the first prototype in just 10 days in May 1995.

2. Q: What was JavaScript originally called?
   A: Mocha, then LiveScript, and finally JavaScript (for marketing purposes).

3. Q: What is ECMAScript?
   A: The standardized specification that dictates how JavaScript should work.

4. Q: What was the significance of ES6 (ES2015)?
   A: It was the largest update to the language, introducing classes, arrow functions, let/const, and promises.

5. Q: Why can't we just remove the bad parts of old JavaScript?
   A: "Don't break the web." Browsers must support websites built 20 years ago, so old features are kept for backwards compatibility.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write an old-style function using `var` and `function` keyword.
Exercise 2: Rewrite that exact same function using modern `const` and an arrow function `() => {}`.
Exercise 3: Console log the string "ES6 changed everything in 2015".
Exercise 4: Research (Google) what year ES5 was released and log it.
Exercise 5: Create an array and use the modern `.at(-1)` method to log the last element.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

JavaScript was built quickly in 1995, leading to some quirky behaviors. 
However, through the standardization of ECMAScript (especially ES6 in 2015), 
it has matured into a highly capable, modern language.
*/
