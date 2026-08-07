//////////////////////////////////////////////////////
// 03. How JavaScript Works (Under the Hood)
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

How does a computer actually understand the JS code you write?
JavaScript needs an "Engine" to read and execute the code. 
The most famous engine is Google's V8 Engine (used in Chrome and Node.js).

The Engine performs a few main tasks:
1. Parsing: Reads your code and turns it into an Abstract Syntax Tree (AST).
2. Compilation (JIT): Converts the AST into machine code (0s and 1s) on the fly.
3. Execution: Runs the machine code.

ASCII Execution Flow:
[Your JS Code] ---> (Engine Parser) ---> [AST] ---> (JIT Compiler) ---> [Machine Code] ---> (CPU Executes)
*/

/*
======================================================
2. Why do we use it? (Why care how it works?)
======================================================

Knowing how JS works helps you:
- Write faster, more optimized code.
- Understand weird errors (like "Maximum call stack size exceeded").
- Ace advanced technical interviews.
*/

/*
======================================================
3. Syntax (Concepts, not syntax)
======================================================

This topic is conceptual. The key components to know are:
- Call Stack: Where function execution is tracked (LIFO - Last In, First Out).
- Memory Heap: Where memory is allocated for objects and variables.
- Event Loop: Handles asynchronous tasks (we'll cover this deeply in a later module).
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: The Call Stack in action
function multiply(a, b) {
    return a * b;
}

function square(n) {
    return multiply(n, n);
}

function printSquare(n) {
    let result = square(n);
    console.log(result);
}

printSquare(4);

/*
ASCII Call Stack Visualization when printSquare(4) is running:

|                 |
| multiply(4, 4)  | <-- Top of stack (executes first)
| square(4)       |
| printSquare(4)  |
| Global Context  | <-- Bottom of stack
-------------------
*/

/*
======================================================
5. Output
======================================================

16

Explanation:
`printSquare` calls `square`, which calls `multiply`. 
The engine resolves `multiply` first, passes the value back to `square`, 
and finally `printSquare` logs it.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Creating an infinite loop that crashes the Call Stack (Stack Overflow).

function inception() {
    inception(); // Calls itself forever
}
// inception(); // UNCOMMENT THIS TO CRASH YOUR NODE.JS

Correct Example:
Always having a "base case" or exit condition in recursive functions so the Call Stack can clear.
*/

/*
======================================================
7. Best Practices
======================================================

- Keep the Call Stack clear! Don't write heavy, synchronous, blocking loops (like a `for` loop that runs 10 billion times), because it freezes the browser.
- Understand that Primitive values (strings, numbers) are stored on the Stack, while Objects/Arrays are stored in the Memory Heap.
*/

/*
======================================================
8. Real-world Example
======================================================

Imagine a website where a user clicks a button to calculate a massive report.
If you do it directly on the main thread, the Call Stack is blocked. The user can't click anything else.
Real-world developers push heavy work to "Web Workers" or APIs to keep the main Call Stack free for UI interactions.
*/

console.log("Start doing things...");
// Simulate a quick function that goes on the stack and pops off immediately
console.log("End doing things...");


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the V8 engine?
   A: It is Google's open-source high-performance JavaScript and WebAssembly engine, written in C++.

2. Q: What is JIT Compilation?
   A: Just-In-Time compilation. JS is compiled to machine code right before it's executed, rather than ahead of time like C++.

3. Q: What happens if the Call Stack gets too large?
   A: A "Stack Overflow" error occurs, crashing the program.

4. Q: Is JavaScript single-threaded?
   A: Yes, it has one Call Stack and one Memory Heap. It executes one thing at a time.

5. Q: Where do Objects live in memory?
   A: In the Memory Heap, which is a large, unstructured region of memory.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write three functions: A, B, and C. A calls B, B calls C, and C logs "Hello".
Exercise 2: Call function A and map out the Call Stack on a piece of paper.
Exercise 3: Write a function that intentionally causes a stack overflow (but comment it out so your script runs!).
Exercise 4: Log a simple number (stored on the stack).
Exercise 5: Create a simple object (stored in the heap) and log it.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

JavaScript runs inside an Engine (like V8). 
The engine compiles JS to machine code using JIT. 
Execution happens on a single Call Stack, meaning JS can only do one task at a time (single-threaded).
*/
