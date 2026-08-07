//////////////////////////////////////////////////////
// 04. How to Run JavaScript
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

To see JavaScript in action, you need an environment to execute it. 
There are two main environments:
1. The Browser (Chrome, Firefox, Edge)
2. Node.js (A runtime that lets JS run on your computer/server directly)
*/

/*
======================================================
2. Why do we use it?
======================================================

- Browser: To manipulate HTML, listen to clicks, and make UI dynamic.
- Node.js: To build backend APIs, access the file system, or run scripts (like we are doing in this repository).
*/

/*
======================================================
3. Syntax
======================================================

Running JS doesn't have a specific JS syntax, but rather terminal commands or HTML tags.
- In Browser: `<script src="app.js"></script>`
- In Node.js Terminal: `node app.js`
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Standard JS code that runs in both Browser and Node.js
const message = "JavaScript is running successfully!";
console.log(message);

// Example 2: Checking the environment
// We can use a trick to see where we are running.
if (typeof window !== "undefined") {
    // 'window' is the global object in a Browser
    console.log("Running in a Web Browser!");
} else if (typeof global !== "undefined") {
    // 'global' is the global object in Node.js
    console.log("Running in Node.js!");
}

/*
======================================================
5. Output
======================================================

If run via `node 04-run-javascript.js`:

JavaScript is running successfully!
Running in Node.js!

Explanation:
Because we are executing this file in the terminal using Node, it detects the `global` object and prints the Node.js message.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to use `document.getElementById()` inside Node.js. Node.js does NOT have a DOM (HTML structure).

Correct Example:
Only using `document` and `window` objects when the code is executed in a browser context.
*/

/*
======================================================
7. Best Practices
======================================================

- Use `console.log()` frequently to ensure your code is actually running.
- When building full-stack apps, cleanly separate your browser JS (frontend) from your Node JS (backend).
*/

/*
======================================================
8. Real-world Example
======================================================

In a real project, a developer might write a script to rename 100 images on their computer. 
They would write a JS file and run it using `node script.js`. 

Later, they might write code for a website button. They link it in HTML using `<script>` and test it by opening the browser's Developer Tools (F12).
*/

console.log("Ready to build real applications!");

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is Node.js?
   A: It is a JavaScript runtime built on Chrome's V8 engine that allows you to run JS outside the browser.

2. Q: Can I use `window.alert()` in Node.js?
   A: No. Node.js does not have browser-specific APIs like `window` or `document`.

3. Q: How do you include a JS file in an HTML document?
   A: Using the `<script src="filename.js"></script>` tag, usually placed at the bottom of the `<body>`.

4. Q: What is the REPL in Node?
   A: Read-Eval-Print Loop. If you type `node` in the terminal and hit enter, you get an interactive prompt to type JS line by line.

5. Q: Where can you see `console.log` output in a browser?
   A: In the Developer Tools Console (F12 -> Console tab).
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Open your terminal, type `node` and press Enter to enter REPL mode. Type `2 + 2` and hit enter.
Exercise 2: Type `.exit` to leave the REPL.
Exercise 3: Write a `console.log` below that says "I know how to run JS".
Exercise 4: Run THIS exact file in your terminal using the command: `node 01-introduction/04-run-javascript.js`.
Exercise 5: Open a browser (Chrome), press F12, go to Console, type `alert("Hello")` and press Enter.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

JavaScript can run in the browser (for web frontend) or on a machine via Node.js (for backend/scripts). 
While the core language is exactly the same, the extra APIs provided to them (DOM vs File System) differ based on the environment.
*/
