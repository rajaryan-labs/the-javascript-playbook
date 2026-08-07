//////////////////////////////////////////////////////
// 03. Loops
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Loops are used to run the exact same block of code multiple times, 
each time with a slightly different value.

The main types of loops in JavaScript are:
1. `for` loop
2. `while` loop
3. `do...while` loop
(There are also `for...of` and `for...in` which we cover in Arrays/Objects).
*/

/*
======================================================
2. Why do we use it?
======================================================

Imagine you need to print the numbers 1 to 1000.
Without loops, you would have to write `console.log()` 1,000 times!
With a loop, you can do it in 3 lines of code.
Loops keep our code DRY (Don't Repeat Yourself).
*/

/*
======================================================
3. Syntax
======================================================

// 1. For Loop
for (initialization; condition; increment/decrement) {
    // code
}

// 2. While Loop
while (condition) {
    // code
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: The standard FOR loop
// Initialization: let i = 0 (Starts at 0)
// Condition: i < 5 (Runs AS LONG AS i is less than 5)
// Increment: i++ (Adds 1 after every loop)
console.log("--- FOR LOOP ---");
for (let i = 0; i < 5; i++) {
    console.log("Iteration number:", i);
}

// Example 2: The WHILE loop
// Better when you don't know exactly how many times the loop should run.
console.log("--- WHILE LOOP ---");
let hp = 3;
while (hp > 0) {
    console.log("Player has", hp, "HP remaining.");
    hp--; // Player takes 1 damage
}
console.log("Player died.");

// Example 3: The DO...WHILE loop
// This loop will ALWAYS run at least ONCE, even if the condition is false!
console.log("--- DO...WHILE LOOP ---");
let count = 10;
do {
    console.log("This will print once even though count is not < 5:", count);
    count++;
} while (count < 5);

/*
======================================================
5. Output
======================================================

--- FOR LOOP ---
Iteration number: 0
Iteration number: 1
Iteration number: 2
Iteration number: 3
Iteration number: 4
--- WHILE LOOP ---
Player has 3 HP remaining.
Player has 2 HP remaining.
Player has 1 HP remaining.
Player died.
--- DO...WHILE LOOP ---
This will print once even though count is not < 5: 10
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Creating an Infinite Loop!
let x = 0;
while (x < 10) {
    console.log(x);
    // FORGOT TO INCREMENT X! 
    // x will always be 0. The loop will run forever and crash your browser/computer.
}

Correct Example:
ALWAYS ensure that the condition will eventually become `false`.
*/

/*
======================================================
7. Best Practices
======================================================

- Use `for` loops when you know exactly how many times you want to iterate (e.g., counting to 10).
- Use `while` loops when the condition depends on an external factor (e.g., waiting for a user to click a button, or while a file is downloading).
- Always use `let` in a for loop (`for (let i = 0...)`). Never use `const` because `i` needs to change!
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Simulating loading a progress bar
let progress = 0;

console.log("Starting download...");

// We don't know exactly when it will hit 100 in real life, so a while loop is great.
while (progress < 100) {
    // Simulating downloading data chunks
    progress += 25; 
    console.log(`Download at ${progress}%`);
}

console.log("Download complete!");

/*
======================================================
9. Interview Questions
======================================================

1. Q: What happens if you use `var` instead of `let` in a `for` loop?
   A: `var` is function-scoped. It will leak out of the loop and exist in the global scope. `let` is block-scoped, so `i` dies the moment the loop finishes.

2. Q: What is the main difference between `while` and `do...while`?
   A: A `while` loop checks the condition BEFORE running. A `do...while` loop checks the condition AFTER running (meaning it always executes at least once).

3. Q: How do you write an infinite loop on purpose?
   A: `while(true) { ... }` or `for(;;) { ... }`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write a `for` loop that prints numbers from 1 to 5.
Exercise 2: Write a `for` loop that counts DOWN from 5 to 1.
Exercise 3: Write a `while` loop that prints "Loading..." 3 times.
Exercise 4: Create an infinite loop, but comment it out so it doesn't crash your system!
Exercise 5: Write a `for` loop that prints only EVEN numbers between 0 and 10. (Hint: increment by 2, or use the `%` operator).

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Loops are essential for repeating tasks.
- `for` loops are best for a known number of iterations.
- `while` loops are best for unknown numbers of iterations.
- Always make sure your loop has a way to end!
*/
