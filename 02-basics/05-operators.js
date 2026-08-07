//////////////////////////////////////////////////////
// 05. Operators
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Operators are special symbols used to perform operations on operands (values and variables).
They are the building blocks of logic and math in JavaScript.

Categories of Operators:
1. Arithmetic Operators (+, -, *, /, %, ++, --)
2. Assignment Operators (=, +=, -=)
3. Comparison Operators (==, ===, !=, !==, >, <, >=, <=)
4. Logical Operators (&&, ||, !)
*/

/*
======================================================
2. Why do we use it?
======================================================

We use operators to:
- Do math calculations (Arithmetic).
- Assign values to variables (Assignment).
- Compare values for `if` statements (Comparison).
- Combine multiple conditions (Logical).
*/

/*
======================================================
3. Syntax
======================================================

<operand> <operator> <operand>
Example: 5 + 10;
*/

/*
======================================================
4. Examples
======================================================
*/

// --- 1. Arithmetic Operators ---
const sum = 5 + 5;        // Addition: 10
const diff = 10 - 5;      // Subtraction: 5
const product = 5 * 5;    // Multiplication: 25
const quotient = 10 / 2;  // Division: 5
const remainder = 11 % 2; // Modulo (Remainder): 1 (Useful for finding even/odd numbers)

let counter = 0;
counter++; // Increment (adds 1): counter is now 1
counter--; // Decrement (subtracts 1): counter is now 0

// --- 2. Assignment Operators ---
let score = 10;
score += 5; // Exactly the same as: score = score + 5. (score is 15)

// --- 3. Comparison Operators (Returns Boolean) ---
const x = 5;
const y = "5";

console.log(x == y);  // true  (Loose equality: compares value only)
console.log(x === y); // false (Strict equality: compares value AND type)

console.log(10 > 5);  // true
console.log(10 <= 10);// true

// --- 4. Logical Operators ---
// && (AND) - Both sides must be true
console.log(true && true);  // true
console.log(true && false); // false

// || (OR) - Only one side needs to be true
console.log(true || false); // true

// ! (NOT) - Flips the boolean
console.log(!true); // false

/*
======================================================
5. Output
======================================================

See console logs above.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using `=` instead of `==` inside an if statement.
let a = 10;
if (a = 5) { ... } // This ASSIGNS 5 to 'a' and returns true. Huge bug!

Correct Example:
if (a === 5) { ... } // Properly compares.
*/

/*
======================================================
7. Best Practices
======================================================

- ALWAYS use `===` (Strict Equality) instead of `==` (Loose Equality). 
  `==` causes weird coercion bugs (e.g., `0 == ""` is true).
- Use parentheses to group complex logical conditions to make them readable.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Checking if a user can buy a video game
const userAge = 16;
const hasParentalConsent = true;

const gameRating = 18;

// Logical AND and OR in action
if (userAge >= gameRating || hasParentalConsent) {
    console.log("Transaction Approved! Downloading game...");
} else {
    console.log("Transaction Denied. You are too young.");
}

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between `==` and `===`?
   A: `==` compares values after doing implicit type conversion. `===` compares values and types directly without conversion. Always use `===`.

2. Q: What does the Modulo (`%`) operator do?
   A: It returns the remainder of a division. Useful to check if a number is even (`num % 2 === 0`).

3. Q: Evaluate this expression: `true && false || true`.
   A: `true`. It evaluates left to right (mostly). `true && false` is `false`. Then `false || true` is `true`.

4. Q: What is the result of `!0`?
   A: `true`. 0 is a falsy value, and `!` flips it to truthy.

5. Q: What is short-circuit evaluation?
   A: With `&&`, if the first operand is false, JS doesn't even look at the second one (it already knows the whole statement is false). Same with `||` if the first is true.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create variables `a = 10` and `b = 3`. Log the remainder of `a / b`.
Exercise 2: Use `+=` to add 15 to a variable `total`.
Exercise 3: Write a strict comparison (`===`) that evaluates to false.
Exercise 4: Log the result of `(5 > 3) && (10 < 20)`.
Exercise 5: Log the result of `!("Hello" === "hello")`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Operators allow us to manipulate and compare data. 
Arithmetic does math, assignment updates variables, comparison checks conditions, and logic combines conditions.
Remember: `===` over `==`.
*/
