//////////////////////////////////////////////////////
// 03. Let, Var, and Const
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

There are three ways to declare variables in JavaScript:
- `var`: The old way (pre-2015). Has function scope.
- `let`: The modern way. Has block scope and can be reassigned.
- `const`: The modern way. Has block scope and CANNOT be reassigned.
*/

/*
======================================================
2. Why do we use it?
======================================================

Why did they add `let` and `const` if we already had `var`?
Because `var` caused massive bugs! It leaked out of loops and `if` statements (called scope leaking), 
and it allowed you to declare the exact same variable twice without throwing an error.
*/

/*
======================================================
3. Syntax
======================================================

var oldStyle = 1;
let modernVariable = 2;
const modernConstant = 3;
*/

/*
======================================================
4. Examples & Differences
======================================================
*/

// 1. Re-assignment
var a = 1; a = 2; // Valid
let b = 1; b = 2; // Valid
const c = 1; 
// c = 2;         // ERROR: Assignment to constant variable.

// 2. Re-declaration
var d = 1; 
var d = 2; // Valid (Dangerous! You might accidentally overwrite data)

let e = 1;
// let e = 2; // ERROR: Identifier 'e' has already been declared. (Safe!)

// 3. Block Scoping (The biggest difference)
if (true) {
    var varVariable = "I am var";
    let letVariable = "I am let";
    const constVariable = "I am const";
}

console.log(varVariable); // Outputs: "I am var" (It leaked out of the block!)
// console.log(letVariable); // ERROR: letVariable is not defined
// console.log(constVariable); // ERROR: constVariable is not defined

/*
======================================================
5. Output
======================================================

If you uncomment the errors above, the script will crash.
This is a GOOD thing. We want our script to crash if we try to access data where we shouldn't.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using `const` for arrays/objects and thinking the contents cannot be changed.

const myArray = [1, 2, 3];
myArray.push(4); // THIS ACTUALLY WORKS! 
console.log(myArray); // [1, 2, 3, 4]

Correct Example:
Understanding that `const` only prevents RE-ASSIGNMENT of the variable itself, not the MUTATION of the object it holds.
myArray = [5, 6, 7]; // THIS will throw an error.
*/

/*
======================================================
7. Best Practices
======================================================

1. NEVER use `var` anymore. There is 0 reason to use it in modern code.
2. ALWAYS use `const` by default.
3. Only change to `let` if you realize the variable needs to be updated (like a counter in a loop).
*/

/*
======================================================
8. Real-world Example
======================================================
*/

const API_KEY = "12345xyz"; // This should never change during app execution
let currentLives = 3;       // This will change as the player plays

function playerHit() {
    currentLives = currentLives - 1;
    console.log("Player hit! Lives remaining: " + currentLives);
}

playerHit();

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the main difference between `var` and `let`?
   A: `var` is function-scoped, `let` is block-scoped. `var` allows redeclaration, `let` does not.

2. Q: Does `const` make an object immutable?
   A: No. `const` prevents reassignment of the variable identifier. The object properties inside can still be mutated. To make an object immutable, you need `Object.freeze()`.

3. Q: What is hoisting?
   A: Hoisting is JS's behavior of moving declarations to the top of the current scope. 

4. Q: Are `let` and `const` hoisted?
   A: Yes, but they are not initialized. They are placed in a "Temporal Dead Zone" (TDZ) and cannot be accessed before the line they are declared on. `var` is hoisted and initialized as `undefined`.

5. Q: If you have an `if` block, can you access a `let` variable outside of it?
   A: No, `let` is block-scoped (constrained by `{ }`).
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Declare a `const` variable `birthYear`.
Exercise 2: Try to change `birthYear` on the next line. Run the file to see the specific TypeError.
Exercise 3: Fix the code by commenting out the reassignment.
Exercise 4: Create a `{ }` block. Inside, declare a `let` variable. Try to `console.log` it outside the block.
Exercise 5: Create a `{ }` block. Inside, declare a `var` variable. Try to `console.log` it outside the block. Notice it works!

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Drop `var`. Default to `const`. Use `let` when necessary. 
Understanding block scoping (`{ }`) is crucial for writing bug-free modern JavaScript.
*/
