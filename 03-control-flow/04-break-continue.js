//////////////////////////////////////////////////////
// 04. Break and Continue
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

`break` and `continue` are special keywords used INSIDE loops to alter their normal behavior.
- `break`: Completely stops and DESTROYS the loop immediately.
- `continue`: Skips the CURRENT iteration of the loop, and jumps to the next one.
*/

/*
======================================================
2. Why do we use it?
======================================================

Sometimes we don't want a loop to finish its entire run.
- `break`: If you are searching a database of 1 million users for "Alice", once you find her at position #5, you want to `break` the loop to save processing time!
- `continue`: If you are processing a list of numbers, and you want to skip all the negative numbers but keep processing the positive ones.
*/

/*
======================================================
3. Syntax
======================================================

if (condition) { break; }
if (condition) { continue; }
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: The BREAK keyword
console.log("--- BREAK EXAMPLE ---");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("Found 5! Stopping the loop entirely.");
        break; 
    }
    console.log(i);
}

// Example 2: The CONTINUE keyword
console.log("--- CONTINUE EXAMPLE ---");
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("Skipping number 3...");
        continue; 
    }
    console.log(i);
}

/*
======================================================
5. Output
======================================================

--- BREAK EXAMPLE ---
1
2
3
4
Found 5! Stopping the loop entirely.

--- CONTINUE EXAMPLE ---
1
2
Skipping number 3...
4
5

Explanation:
In the first loop, we never reach 6, 7, 8, etc., because `break` killed the loop.
In the second loop, we skipped 3, but the loop kept going for 4 and 5.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using `break` outside of a loop or switch statement.
if (true) { break; } // SyntaxError: Illegal break statement

Correct Example:
`break` and `continue` ONLY work inside of loops (and `break` inside switch).
*/

/*
======================================================
7. Best Practices
======================================================

- Use `break` to drastically improve performance when searching through large datasets. Once you find what you need, stop looking!
- Don't overuse `continue` if a simple `if` statement could achieve the same thing (it can make code harder to read).
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Imagine a list of servers. We want to find the first one that is "offline" and sound an alarm.
// (We will use an array, which we cover fully later).
const servers = ["online", "online", "offline", "online", "online"];

for (let i = 0; i < servers.length; i++) {
    if (servers[i] === "offline") {
        console.log("🚨 ALARM: Found an offline server at position", i);
        console.log("Stopping the check...");
        break; // Stop checking the rest, we need to fix this one!
    }
    console.log(`Server ${i} is fine.`);
}


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between `break` and `continue`?
   A: `break` exits the entire loop. `continue` skips only the current iteration and moves to the next one.

2. Q: Can I use `return` instead of `break` inside a loop?
   A: Yes, IF the loop is inside a function. `return` will kill the loop AND exit the function entirely.

3. Q: Can `continue` be used in a `switch` statement?
   A: No. `continue` is strictly for loops.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write a `for` loop counting from 1 to 10.
Exercise 2: Inside the loop, use `break` to stop it when it hits 7.
Exercise 3: Write a second `for` loop counting from 1 to 10.
Exercise 4: Inside the second loop, use `continue` to skip the number 4.
Exercise 5: What would happen if you use `break` in a `while(true)` loop? (Answer: It's how you safely exit an intentional infinite loop).

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

`break` and `continue` give you fine-grained control over your loops.
`break` = Stop forever.
`continue` = Skip this one time.
*/
