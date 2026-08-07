//////////////////////////////////////////////////////
// 05. Rest Parameters
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

The Rest Parameter syntax (`...`) allows a function to accept an indefinite (infinite) 
number of arguments as an Array.
It "gathers up" the REST of the arguments into a single bundle.
*/

/*
======================================================
2. Why do we use it?
======================================================

Sometimes you don't know how many arguments a user will pass to your function.
For example, `Math.max(1, 2, 3, 4, 5)` can take as many numbers as you want.
Before Rest Parameters, developers had to use a clunky built-in object called `arguments`,
but `arguments` wasn't a real Array, so you couldn't use map/filter/reduce on it.
*/

/*
======================================================
3. Syntax
======================================================

function funcName(...variableName) {
    // variableName is now an Array containing all passed arguments
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Basic Rest Parameter
function sumAll(...numbers) {
    // `numbers` is a real Array!
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log("Sum of 2 numbers:", sumAll(10, 20));
console.log("Sum of 5 numbers:", sumAll(1, 2, 3, 4, 5));


// Example 2: Mixing normal parameters with Rest
// You can have standard parameters first, and gather the "rest" at the end.
function buildTeam(captain, ...teamMembers) {
    console.log(`The captain is ${captain}.`);
    console.log(`The team members are: ${teamMembers.join(", ")}`);
}

buildTeam("Iron Man", "Hulk", "Thor", "Captain America");

/*
======================================================
5. Output
======================================================

Sum of 2 numbers: 30
Sum of 5 numbers: 15
The captain is Iron Man.
The team members are: Hulk, Thor, Captain America

Explanation:
In Example 2, "Iron Man" was assigned to `captain`. 
The remaining 3 arguments were scooped up by `...teamMembers` into an array.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Putting the Rest parameter anywhere EXCEPT the very end.
function badFunc(...args, param1) { ... } // SyntaxError!

Correct Example:
The Rest parameter MUST be the last parameter in the list.
function goodFunc(param1, ...args) { ... }
*/

/*
======================================================
7. Best Practices
======================================================

- Use Rest Parameters instead of the old `arguments` object in modern code.
- Remember that the Rest parameter is a standard Array, so you have full access to `.length`, `.map()`, `.filter()`, etc.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A logging function that adds a timestamp to whatever you want to log
function logWithTime(prefix, ...messages) {
    const time = new Date().toLocaleTimeString();
    
    // We can spread the messages array inside console.log!
    console.log(`[${time}] [${prefix}]`, ...messages);
}

logWithTime("INFO", "User logged in.", "ID: 45", "IP: 192.168.0.1");

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between the `arguments` object and Rest Parameters?
   A: `arguments` is an array-like object (missing array methods like .map) available only in standard functions. Rest parameters return a true Array and work in Arrow Functions.

2. Q: Can a function have multiple Rest parameters?
   A: No. You can only have one `...rest`, and it must be at the very end.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write an arrow function `multiplyAll` that takes `...nums`.
Exercise 2: Inside, create a variable `total = 1`. Loop through `nums` and multiply `total` by each number. Return it.
Exercise 3: Call `multiplyAll(2, 5, 2)` and log the result (Should be 20).
Exercise 4: Write a function `introduce(name, ...hobbies)`. 
Exercise 5: Make it log: "My name is [name] and I like [hobbies]". Call it with a name and 3 hobbies.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Rest Parameters (`...`) gather up multiple loose arguments into a single Array.
They must always be the last parameter in the function definition.
*/
