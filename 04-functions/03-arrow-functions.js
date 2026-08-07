//////////////////////////////////////////////////////
// 03. Arrow Functions
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Arrow functions were introduced in ES6 (2015). 
They are a more concise, shorter syntax for writing Function Expressions.
They also handle the `this` keyword differently (which we cover in advanced modules).
*/

/*
======================================================
2. Why do we use it?
======================================================

Developers love them because they save keystrokes.
Instead of typing `function() {}`, you just type `() => {}`.
For simple one-line functions, you can even drop the `{}` and the `return` keyword!
*/

/*
======================================================
3. Syntax
======================================================

// Standard Arrow Function
const funcName = (params) => {
    return something;
}

// Implicit Return (One-liner, no {} and no `return`)
const oneLiner = (params) => something;
*/

/*
======================================================
4. Examples
======================================================
*/

// 1. The old way (Function Expression)
const addOld = function(a, b) {
    return a + b;
};

// 2. The Arrow Function way
const addNew = (a, b) => {
    return a + b;
};

// 3. The Implicit Return Arrow Function (Super short!)
// If there's only ONE line of code, it automatically returns that value.
const addShort = (a, b) => a + b;

console.log(addShort(10, 10)); // 20

// 4. Single Parameter Short-hand
// If there is exactly ONE parameter, you can omit the parenthesis ().
const square = num => num * num;

console.log(square(5)); // 25

// 5. Returning an Object Implicitly
// To return an object implicitly, you MUST wrap it in ().
const getUser = () => ({ name: "Alice", age: 30 });
console.log(getUser());

/*
======================================================
5. Output
======================================================

20
25
{ name: 'Alice', age: 30 }

Explanation:
Arrow functions do the exact same thing as standard functions, just with less boilerplate text.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to return an object implicitly without parentheses.
const getObj = () => { id: 1 }; // JS thinks {} is a code block, not an object. Returns undefined.

Correct Example:
const getObj = () => ({ id: 1 }); // Wrapped in ()
*/

/*
======================================================
7. Best Practices
======================================================

- Use Arrow Functions as your default way of writing functions in modern JS.
- Use Implicit Returns heavily for simple math or mapping data.
- Do NOT use arrow functions when you specifically need the standard `this` context (e.g., in Object Methods or traditional DOM events).
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Arrow functions are extremely common in Array methods (like map, filter).
// We will cover Arrays later, but look how clean this is:

const prices = [10, 20, 30];

// Double every price in one line
const doubled = prices.map(price => price * 2);

console.log("Original Prices:", prices);
console.log("Doubled Prices:", doubled);

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is an Implicit Return?
   A: When you omit the `{}` in an arrow function, it automatically returns whatever expression is on the right side of the arrow.

2. Q: How does `this` differ in Arrow Functions?
   A: Arrow functions do not have their own `this` binding. They inherit `this` from the outer scope (lexical scoping).

3. Q: Can I use the `arguments` object in an arrow function?
   A: No, arrow functions do not bind the `arguments` object. You must use rest parameters (`...args`) instead.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Convert this to an arrow function: `const sayHi = function() { return "Hi"; }`
Exercise 2: Write an arrow function with implicit return that multiplies a number by 10.
Exercise 3: Write an arrow function that takes no parameters and returns your favorite food.
Exercise 4: Write an arrow function that explicitly (using `{}` and `return`) checks if a number is positive.
Exercise 5: Call all your functions and log the results.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Arrow functions `() => {}` are the modern, concise way to write functions.
They allow for implicit returns, making short operations extremely clean.
*/
