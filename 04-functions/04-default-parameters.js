//////////////////////////////////////////////////////
// 04. Default Parameters
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Default parameters allow you to set a fallback value for a function parameter 
in case the user forgets to pass an argument, or if they pass `undefined`.
*/

/*
======================================================
2. Why do we use it?
======================================================

Before ES6, if you called a function without passing an argument, it defaulted to `undefined`.
This often resulted in bugs, like `undefined + 5 = NaN`.
To fix it, developers had to write clunky `if` statements inside the function to check 
if a parameter was undefined. 
Default parameters give us a clean, built-in way to handle this.
*/

/*
======================================================
3. Syntax
======================================================

function myFunc(param1 = defaultValue) {
    // code
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: The ES5 (Old) Way
function oldGreet(name) {
    // We had to manually check if name was falsy/undefined
    if (!name) {
        name = "Guest";
    }
    console.log(`Hello, ${name}!`);
}
oldGreet(); // "Hello, Guest!"

// Example 2: The ES6 (Modern) Way
// We assign the default value right in the parameter list.
function modernGreet(name = "Guest") {
    console.log(`Hello, ${name}!`);
}

modernGreet();       // "Hello, Guest!" (Uses default)
modernGreet("Alex"); // "Hello, Alex!" (Overrides default)

// Example 3: Multiple defaults and expressions
// You can even use math or other variables as defaults!
function calculatePrice(price, tax = 0.05, discount = 0) {
    return (price + (price * tax)) - discount;
}

console.log(calculatePrice(100)); // Uses default tax (0.05) and default discount (0)
console.log(calculatePrice(100, 0.10, 5)); // Overrides everything

/*
======================================================
5. Output
======================================================

Hello, Guest!
Hello, Guest!
Hello, Alex!
105
105
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Putting default parameters FIRST, before required ones.
function createUser(role = "user", name) { ... }
createUser("Alice"); // This assigns "Alice" to role, and name is undefined!

Correct Example:
ALWAYS put your default parameters at the END of the list.
function createUser(name, role = "user") { ... }
*/

/*
======================================================
7. Best Practices
======================================================

- Use default parameters instead of `||` fallbacks inside the function body.
- Only pass `undefined` if you want to intentionally trigger the default value when skipping arguments. (Passing `null` will NOT trigger the default parameter, it will literally pass `null`).
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Creating a user profile where avatar is optional
const createProfile = (username, avatarUrl = "default-avatar.png") => {
    return {
        username: username,
        avatarUrl: avatarUrl,
        createdAt: new Date()
    };
};

// User provides no avatar
const user1 = createProfile("gamer99");
console.log(user1);

// User provides a custom avatar
const user2 = createProfile("pro_coder", "my-face.jpg");
console.log(user2);

/*
======================================================
9. Interview Questions
======================================================

1. Q: If I pass `null` to a parameter with a default value, what happens?
   A: The parameter becomes `null`. Default parameters ONLY trigger if the argument is missing completely, or explicitly set to `undefined`.

2. Q: Can a default parameter refer to a previous parameter?
   A: Yes! `function calculate(price, total = price * 2) { ... }` is perfectly valid.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write an arrow function `multiply` that takes `a` and `b`. Set the default for `b` to 1.
Exercise 2: Call `multiply(5)` and log the result (Should be 5).
Exercise 3: Call `multiply(5, 4)` and log the result (Should be 20).
Exercise 4: Write a function `makeCoffee(type = "Black")` that logs "Making a [type] coffee".
Exercise 5: Call `makeCoffee()` and `makeCoffee("Latte")`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Default parameters save us from `undefined` bugs. 
They provide fallback values. Always put them at the end of your parameter list!
*/
