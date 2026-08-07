//////////////////////////////////////////////////////
// 02. Methods and the 'this' Keyword
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

- A "Method" is simply a function that is stored inside an object.
- The `this` keyword is a special identifier used inside methods. It refers to the 
  object that is currently executing the method.
*/

/*
======================================================
2. Why do we use it?
======================================================

If an object has properties (like `firstName`), and it has a method (like `greet()`), 
the method needs a way to access the object's properties. 
If we just type `firstName`, JavaScript looks for a global variable.
By typing `this.firstName`, we tell JS: "Look inside THIS specific object."
*/

/*
======================================================
3. Syntax
======================================================

const obj = {
    key: "value",
    methodName: function() {
        console.log(this.key);
    },
    modernMethod() {
        // ES6 shorthand
        console.log(this.key);
    }
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Basic Method and 'this'
const user = {
    firstName: "Tony",
    lastName: "Stark",
    // ES6 shorthand for methods (No `function` keyword needed)
    getFullName() {
        // Without 'this.', JS would look for global variables.
        return `${this.firstName} ${this.lastName}`;
    },
    greet() {
        console.log(`I am ${this.getFullName()}!`);
    }
};

user.greet();


// Example 2: The Danger of Arrow Functions in Objects
const badUser = {
    name: "Bruce Banner",
    // Arrow functions DO NOT bind their own 'this' keyword!
    // They inherit it from the outer window/global scope.
    sayName: () => {
        console.log(`Hulk smash ${this.name}!`); 
    }
};

badUser.sayName(); 

/*
======================================================
5. Output
======================================================

I am Tony Stark!
Hulk smash undefined!

Explanation:
Tony Stark worked perfectly because standard methods bind `this` to the object.
Bruce Banner failed because arrow functions look outside the object. In Node.js, `this.name` is undefined globally.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using arrow functions for object methods when you need to access object properties.

Correct Example:
ALWAYS use the ES6 method shorthand `methodName() {}` or standard `function() {}` inside objects.
*/

/*
======================================================
7. Best Practices
======================================================

- Think of `this` as "the object to the left of the dot". 
  When you call `user.greet()`, `user` is left of the dot, so `this` = `user`.
- Arrow functions are fantastic, but NEVER use them as object methods if they need to read sibling properties.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A simple counter object
const counter = {
    currentValue: 0,
    increment() {
        this.currentValue++;
        console.log("Count is now:", this.currentValue);
    },
    reset() {
        this.currentValue = 0;
        console.log("Counter reset.");
    }
};

counter.increment(); // 1
counter.increment(); // 2
counter.reset();     // 0

/*
======================================================
9. Interview Questions
======================================================

1. Q: What does `this` refer to in a method?
   A: It refers to the owner object of the method (the object that called the method).

2. Q: What does `this` refer to in a normal, global function?
   A: In a browser, it refers to the `window` object. In strict mode, it is `undefined`.

3. Q: Why shouldn't you use arrow functions as methods?
   A: Arrow functions have "lexical scoping" for `this`. They don't bind their own `this`, meaning they cannot access the object's properties via `this`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an object `dog` with properties `name` and `breed`.
Exercise 2: Add a method `bark()` that logs "Woof! My name is [name]".
Exercise 3: Call `dog.bark()`.
Exercise 4: Add an arrow function method `badBark: () => {}` that tries to log the name. Call it to see the `undefined` error.
Exercise 5: Add a method `changeName(newName)` that updates `this.name`. Call it, then call `bark()` again.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Methods are functions inside objects. 
The `this` keyword allows those methods to access the object's internal data.
Avoid using arrow functions for object methods.
*/
