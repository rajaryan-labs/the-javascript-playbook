//////////////////////////////////////////////////////
// 01. Variables
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Variables are containers for storing data values.
Think of a variable as a labeled box where you can put some information, 
and then you can find that information later by looking for the label on the box.
*/

/*
======================================================
2. Why do we use it?
======================================================

Without variables, a program couldn't remember anything!
We use variables to:
- Store user input.
- Keep track of scores in a game.
- Hold data fetched from a database.
- Make code reusable and easier to read.
*/

/*
======================================================
3. Syntax
======================================================

In modern JavaScript, we declare variables using `let` or `const`.
(We will cover `var` and the deep differences in a later file).

Keyword | Name     | Assignment Operator | Value 
--------|----------|---------------------|-------
let     | age      | =                   | 25;
const   | username | =                   | "Alice";
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Declaration and Assignment
let playerName = "Hero"; // Declaring a variable and assigning it immediately
let playerScore;         // Declaring a variable without assigning a value (it becomes `undefined`)
playerScore = 100;       // Assigning a value later

// Example 2: Updating a variable (only works with `let`, not `const`)
let currentLevel = 1;
currentLevel = 2; // Value is updated

// Example 3: Storing different data types
let isGameOver = false;
let money = 99.99;

/*
======================================================
5. Output
======================================================
*/

console.log(playerName);
console.log(playerScore);
console.log(currentLevel);

/*
Output if you run `node 01-variables.js`:

Hero
100
2

Explanation:
The console prints the values held INSIDE the variables, not the variable names themselves.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
let 1stPlayer = "John"; // Error: Variable names cannot start with a number.
let my-name = "John";   // Error: Hyphens are not allowed.

Correct Example:
let firstPlayer = "John"; // Use camelCase
let my_name = "John";     // snake_case is allowed (but camelCase is JS standard)
*/

/*
======================================================
7. Best Practices
======================================================

- Always use camelCase for variables (e.g., `userShoppingCart`).
- Give variables descriptive names. `let data = 5;` is bad. `let totalUsers = 5;` is good.
- Use `const` by default. Only use `let` if you know the value will change (like a counter).
*/

/*
======================================================
8. Real-world Example
======================================================

Imagine a shopping cart checkout process.
*/

let cartTotal = 0;       // The total starts at zero
const taxRate = 0.08;    // Tax rate never changes during checkout, so we use const

// User adds items
cartTotal = cartTotal + 50.00;
cartTotal = cartTotal + 25.50;

let finalPrice = cartTotal + (cartTotal * taxRate);
console.log("Final Price to charge card: $" + finalPrice);


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between declaring and initializing a variable?
   A: Declaring is creating the label (`let x;`). Initializing is giving it the first value (`let x = 10;`).

2. Q: What happens if you try to use a variable before declaring it?
   A: With `let` and `const`, you get a ReferenceError (due to the Temporal Dead Zone).

3. Q: Can variable names contain special characters?
   A: Only the dollar sign ($) and underscore (_) are allowed as special characters.

4. Q: Is JavaScript case-sensitive?
   A: Yes. `let age = 5;` and `let Age = 10;` are two entirely different variables.

5. Q: What value does an uninitialized variable hold?
   A: It holds the special value `undefined`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Declare a variable named `myFavoriteColor` and assign it your favorite color.
Exercise 2: Log `myFavoriteColor` to the console.
Exercise 3: Change the value of `myFavoriteColor` to another color and log it again.
Exercise 4: Declare a variable `isHungry` without assigning it a value. Log it.
Exercise 5: Try to create a variable with an invalid name (like starting with a number) and watch the error when you run the file.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Variables are the foundation of any program. They store data in memory.
Use `let` for values that change, and `const` for values that stay the same.
Always use descriptive, camelCased names.
*/
