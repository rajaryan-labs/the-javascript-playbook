//////////////////////////////////////////////////////
// 08. Higher-Order Functions
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

A Higher-Order Function (HOF) is any function that does at least one of the following:
1. Takes one or more functions as arguments (like taking a Callback!).
2. Returns a function as its result.

If you understand Callbacks, you already understand half of Higher-Order Functions!
*/

/*
======================================================
2. Why do we use it?
======================================================

HOFs allow for incredibly powerful and abstract programming patterns.
Instead of writing loops to process data, JavaScript provides built-in HOFs 
like `.map()`, `.filter()`, and `.reduce()` that handle the looping logic for you, 
while you just provide the logic for what to do with each item.
*/

/*
======================================================
3. Syntax
======================================================

// A function that returns a function
function HOF() {
    return function() {
        // do something
    }
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: A function that takes a function (We saw this in Callbacks)
// `setTimeout` is a built-in Higher-Order Function!
function sayHi() { console.log("Hi!"); }
// setTimeout(sayHi, 1000); // Takes sayHi as an argument.

// Example 2: A function that returns another function (Closures preview)
function multiplier(factor) {
    // It returns a whole new function!
    return function(number) {
        return number * factor;
    };
}

// We create a specific function that always multiplies by 2
const double = multiplier(2);
// We create another that always multiplies by 10
const decuple = multiplier(10);

console.log(double(5));   // 10
console.log(decuple(5));  // 50


// Example 3: Built-in Array HOFs (Very Common)
const numbers = [1, 2, 3, 4, 5];

// `.map` is an HOF. It takes a function and runs it on every element.
const squared = numbers.map(num => num * num);

console.log("Squared numbers:", squared);

/*
======================================================
5. Output
======================================================

10
50
Squared numbers: [ 1, 4, 9, 16, 25 ]

Explanation:
In Example 2, `multiplier` is an HOF because it returns a function. 
In Example 3, `.map()` is an HOF because it takes an arrow function as an argument.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Thinking all functions are HOFs.
function add(a, b) { return a + b; } // NOT a HOF. Just takes numbers and returns a number.

Correct Example:
function runOperation(a, b, operation) { return operation(a, b); } // HOF! Takes a function.
*/

/*
======================================================
7. Best Practices
======================================================

- Embrace built-in array HOFs (`map`, `filter`, `reduce`) instead of writing `for` loops. It makes your code much cleaner and more "functional".
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A real-world authentication checker HOF
// It takes a function and returns a "protected" version of that function.

function requireAdmin(func) {
    return function(userRole) {
        if (userRole === "admin") {
            func(); // Allowed!
        } else {
            console.log("Access Denied. Admins only.");
        }
    };
}

const viewSecretDashboard = () => console.log("Welcome to the secret dashboard!");

// Create the protected function
const protectedDashboard = requireAdmin(viewSecretDashboard);

protectedDashboard("guest"); // Access Denied
protectedDashboard("admin"); // Welcome to the secret dashboard!

/*
======================================================
9. Interview Questions
======================================================

1. Q: What makes a function a "Higher-Order Function"?
   A: It either takes a function as an argument, returns a function, or both.

2. Q: Why are functions in JS called "First-Class Citizens"?
   A: Because they can be treated like any other variable: stored in variables, passed as arguments, and returned from other functions.

3. Q: Name 3 built-in Higher Order Functions in JavaScript.
   A: `Array.prototype.map()`, `Array.prototype.filter()`, `setTimeout()`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write an HOF called `greetingGenerator` that takes a `greeting` string (e.g., "Hello").
Exercise 2: Make it return a function that takes a `name` string, and logs `greeting + ", " + name`.
Exercise 3: Use the HOF to create a `sayHola` function (`const sayHola = greetingGenerator("Hola")`).
Exercise 4: Call `sayHola("Carlos")`.
Exercise 5: Use the built-in `.filter()` HOF on the array `[10, 15, 20, 25]` to return only numbers greater than 15.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Higher-Order Functions elevate JS into a powerful functional language.
By passing functions as arguments and returning functions, we can create highly abstract, reusable code patterns.
*/
