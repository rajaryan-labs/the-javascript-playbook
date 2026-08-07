//////////////////////////////////////////////////////
// 01. Function Declarations
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

A function is a reusable block of code designed to perform a particular task.
A "Function Declaration" is the most traditional way to create a function in JavaScript.
You define it once, and you can "call" or "invoke" it as many times as you want.
*/

/*
======================================================
2. Why do we use it?
======================================================

Without functions, you would have to write the exact same code over and over again.
Functions allow you to:
1. Re-use code.
2. Organize your code into logical blocks.
3. Pass data in (Parameters) and get data out (Return values).
*/

/*
======================================================
3. Syntax
======================================================

function functionName(parameter1, parameter2) {
    // code to be executed
    return value;
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Basic Function (No parameters)
function sayHello() {
    console.log("Hello, World!");
}

sayHello(); // Calling the function

// Example 2: Function with Parameters
function greetUser(firstName) {
    console.log(`Welcome back, ${firstName}!`);
}

greetUser("Alice");
greetUser("Bob");

// Example 3: Function that Returns a value
// `return` stops the function and sends a value back to where it was called.
function addNumbers(a, b) {
    return a + b;
}

const result = addNumbers(10, 20); // We capture the returned value in a variable
console.log("The sum is:", result);

/*
======================================================
5. Output
======================================================

Hello, World!
Welcome back, Alice!
Welcome back, Bob!
The sum is: 30

Explanation:
Functions do nothing until they are invoked using `()`. 
`addNumbers` gave us `30`, which we stored in `result`.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Forgetting the `return` keyword if you need the data later.
function multiply(x, y) {
    x * y; 
}
let calc = multiply(5, 5); // calc will be `undefined`!

Correct Example:
Always use `return` if you expect an output.
*/

/*
======================================================
7. Best Practices
======================================================

- Name your functions with verbs indicating what they do (e.g., `getUser`, `calculateTotal`, `showMenu`).
- A function should ideally do ONE specific thing (Single Responsibility Principle). If a function is 500 lines long, it's doing too much.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Calculating tax for an e-commerce checkout
function calculateFinalPrice(cartTotal, taxPercentage) {
    const taxDecimal = taxPercentage / 100;
    const taxAmount = cartTotal * taxDecimal;
    const finalPrice = cartTotal + taxAmount;
    
    return finalPrice;
}

const checkout1 = calculateFinalPrice(100, 8); // $100 cart, 8% tax
const checkout2 = calculateFinalPrice(50, 10); // $50 cart, 10% tax

console.log(`Customer 1 pays: $${checkout1}`);
console.log(`Customer 2 pays: $${checkout2}`);


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between a Parameter and an Argument?
   A: Parameters are the variable names in the function definition (`function test(param)`). Arguments are the actual values passed in when calling (`test("arg")`).

2. Q: What happens to code written after the `return` statement?
   A: It is never executed. `return` completely exits the function.

3. Q: Are Function Declarations hoisted?
   A: Yes! You can call a function declaration *before* you define it in the code, and JS will still execute it (it moves them to the top of the scope).
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write a function declaration called `sayGoodbye` that logs "Goodbye!". Call it.
Exercise 2: Write a function called `multiply` that takes two parameters (`num1`, `num2`) and returns their product.
Exercise 3: Call `multiply(4, 5)` and store the result in a variable called `product`. Log it.
Exercise 4: Test hoisting: Call a function `testHoisting()` on line 1, and define it on line 2. See if it works.
Exercise 5: Write a function that takes a name, and returns a template literal `Hello, [name]!`. Log the result.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Function Declarations are hoisted, meaning they can be called anywhere in the file. 
Use parameters to pass data in, and `return` to pass data out.
*/
