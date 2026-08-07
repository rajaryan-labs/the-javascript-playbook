//////////////////////////////////////////////////////
// 01. If / Else Statements (Conditionals)
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

If/Else statements are conditional statements. 
They allow your program to make decisions. 
"IF this condition is true, DO this. ELSE, DO that."
*/

/*
======================================================
2. Why do we use it?
======================================================

Without conditionals, our code would execute top-to-bottom without skipping anything.
Conditionals let us build logic:
- IF the user's password is correct, log them in.
- IF they are an admin, show the dashboard. ELSE, show the homepage.
*/

/*
======================================================
3. Syntax
======================================================

if (condition) {
    // Code runs if condition is TRUE
} else if (anotherCondition) {
    // Code runs if first was false, and this is TRUE
} else {
    // Code runs if ALL above were FALSE
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Simple If
let isRaining = true;
if (isRaining) {
    console.log("Don't forget your umbrella!");
}

// Example 2: If / Else
let score = 75;
if (score >= 90) {
    console.log("You got an A!");
} else {
    console.log("You didn't get an A.");
}

// Example 3: If / Else If / Else
let hour = 14; // 2 PM (24hr clock)
if (hour < 12) {
    console.log("Good morning!");
} else if (hour < 18) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}

/*
======================================================
5. Output
======================================================

Don't forget your umbrella!
You didn't get an A.
Good afternoon!

Explanation:
The JS Engine evaluates the expression inside the `()`. If it equals `true`, it enters the `{}` block. Once a block is entered, the rest of the `else if/else` chain is skipped.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using assignment `=` instead of equality `===`.
let money = 0;
if (money = 100) { 
    // This assigns 100 to money. 100 is truthy, so this block runs! Huge bug!
}

Correct Example:
if (money === 100) { ... }
*/

/*
======================================================
7. Best Practices
======================================================

- Don't check for true like this: `if (isRaining === true)`. 
  Instead, just do: `if (isRaining)`.
- Don't check for false like this: `if (isRaining === false)`.
  Instead, use the NOT operator: `if (!isRaining)`.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Form validation simulation
const emailInput = "user@example.com";
const passwordInput = "secret123";

if (!emailInput) {
    console.log("Error: Email is required.");
} else if (passwordInput.length < 8) {
    console.log("Error: Password must be at least 8 characters.");
} else {
    console.log("Success: Form submitted!");
}


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is a Truthy/Falsy value?
   A: JS coerces conditions to booleans. 0, "", null, undefined, NaN, and false are Falsy. Everything else is Truthy.

2. Q: What happens if I forget the curly braces `{}` in an `if` statement?
   A: Only the immediate next line of code is considered part of the `if` statement. (It is bad practice to omit `{}`).

3. Q: What is the Ternary Operator?
   A: A one-line shorthand for if/else. Syntax: `condition ? trueExpression : falseExpression`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a variable `temperature = 30`. 
Exercise 2: Write an if/else if/else statement:
   - If temp is > 80, log "Too hot".
   - If temp is > 50, log "Nice weather".
   - Else, log "Too cold".
Exercise 3: Refactor this bad code to be clean: `if (hasTicket === true)`
Exercise 4: Write a Ternary Operator that checks if `age = 20` is >= 18. Output "Adult" or "Minor".
Exercise 5: What is the output of `if ("0") { console.log("Yes") }`? Try it!

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

`if/else` statements control the flow of your application. 
They evaluate a boolean condition and branch your code accordingly.
*/
