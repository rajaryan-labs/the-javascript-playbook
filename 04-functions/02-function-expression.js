//////////////////////////////////////////////////////
// 02. Function Expressions
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

A Function Expression is when you create a function and immediately assign it to a variable.
Instead of starting with the `function` keyword, you start with `const` or `let`.
These are sometimes called "Anonymous Functions" because the function itself doesn't have a name, 
only the variable holding it does.
*/

/*
======================================================
2. Why do we use it?
======================================================

Function Expressions enforce a strict top-to-bottom coding flow.
Unlike Function Declarations, they are NOT hoisted. 
This means you cannot call them before they are defined, which many developers prefer 
because it prevents spaghetti code and unexpected behaviors.
*/

/*
======================================================
3. Syntax
======================================================

const variableName = function(parameters) {
    // code
    return value;
};
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: A standard Function Expression
const greet = function(name) {
    return `Hello, ${name}!`;
}; // Notice the semicolon here! It's a variable assignment.

console.log(greet("John"));

// Example 2: Hoisting Difference
// If we try to call it before it's defined:
/*
  calculateTotal(10, 5); // ERROR: Cannot access 'calculateTotal' before initialization

  const calculateTotal = function(a, b) {
      return a + b;
  };
*/

/*
======================================================
5. Output
======================================================

Hello, John!

Explanation:
The variable `greet` now holds a function in memory. 
We execute that function by adding `()` to the end of the variable name.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to invoke a function expression before it's initialized.
console.log(myFunc()); 
const myFunc = function() { return "Hi"; };

Correct Example:
Define first, invoke second.
const myFunc = function() { return "Hi"; };
console.log(myFunc());
*/

/*
======================================================
7. Best Practices
======================================================

- Use `const` for function expressions to ensure you don't accidentally overwrite the function later with another value.
- Add semicolons at the end of function expressions because they are variable assignments.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// In real-world apps, we often pass function expressions as arguments to other functions.
// (We will cover this deeply in the Callbacks module).

const performMath = function(a, b, operationStr) {
    if (operationStr === "add") return a + b;
    if (operationStr === "subtract") return a - b;
};

const result = performMath(100, 40, "subtract");
console.log(`Result of math: ${result}`);

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the main difference between a Function Declaration and a Function Expression?
   A: Function Declarations are hoisted (can be called before defined). Function Expressions are not hoisted.

2. Q: Can a Function Expression have a name?
   A: Yes, it's called a "Named Function Expression" (e.g., `const math = function add() {}`), though it's rare. The name is usually only useful for debugging stack traces.

3. Q: Why use `const` instead of `let` for a function expression?
   A: To prevent accidentally reassigning the variable to a string or number later in the code, which would destroy the function.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a function expression named `divide` that takes two numbers and returns their quotient.
Exercise 2: Call `divide(20, 4)` and log the result.
Exercise 3: Try to call `divide(20, 4)` BEFORE the line where you declared it. Run the file and read the error.
Exercise 4: Comment out the error line so the script runs again.
Exercise 5: Create a function expression `isEven` that takes a number and returns true if it's even, false otherwise.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Function expressions store anonymous functions inside variables.
They are not hoisted, meaning they enforce writing code in a logical, chronological order.
*/
