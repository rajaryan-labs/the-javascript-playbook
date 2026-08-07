//////////////////////////////////////////////////////
// 01. Object Basics
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

An Object is a collection of related data and/or functionality.
It consists of variables (called "properties") and functions (called "methods") 
stored in "key-value" pairs.
*/

/*
======================================================
2. Why do we use it?
======================================================

Imagine representing a user in your code. 
Without objects, you'd need multiple loose variables:
let userName = "Alice";
let userAge = 25;
let userEmail = "alice@test.com";

With an object, you group them logically:
let user = { name: "Alice", age: 25, email: "alice@test.com" };
*/

/*
======================================================
3. Syntax
======================================================

const objectName = {
    key1: "value1",
    key2: 100,
    key3: true
};
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Creating an Object Literal
const car = {
    make: "Toyota",
    model: "Camry",
    year: 2022,
    isElectric: false
};

// Example 2: Accessing Properties (Dot Notation vs Bracket Notation)
console.log("Car Make:", car.make);         // Dot Notation (Standard)
console.log("Car Year:", car["year"]);      // Bracket Notation (Useful for dynamic keys)

// Example 3: Adding and Updating Properties
car.color = "Blue";       // Adds a new property
car.year = 2023;          // Updates an existing property

console.log("Updated Car:", car);

// Example 4: Deleting Properties
delete car.isElectric;

console.log("After Delete:", car);

/*
======================================================
5. Output
======================================================

Car Make: Toyota
Car Year: 2022
Updated Car: { make: 'Toyota', model: 'Camry', year: 2023, isElectric: false, color: 'Blue' }
After Delete: { make: 'Toyota', model: 'Camry', year: 2023, color: 'Blue' }
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Using `=` instead of `:` inside the object literal.
const badObj = {
    name = "John" // SyntaxError!
};

Correct Example:
Use `:` to separate keys and values, and `,` to separate pairs.
const goodObj = {
    name: "John"
};
*/

/*
======================================================
7. Best Practices
======================================================

- Always use Dot Notation (`object.property`) unless the property name is stored in a variable, has a space, or starts with a number. In those cases, use Bracket Notation (`object["my prop"]`).
- Declare objects with `const`. It prevents you from accidentally overwriting the entire object, but still allows modifying its properties.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Dynamic Key Access (Real-world use of Bracket Notation)
function getProperty(obj, keyName) {
    // We cannot use obj.keyName here, because it would literally look for a property named "keyName".
    // We MUST use bracket notation to evaluate the variable.
    return obj[keyName]; 
}

const laptop = { brand: "Apple", chip: "M2" };
const userSearchTerm = "chip"; 

console.log("User searched for chip:", getProperty(laptop, userSearchTerm));


/*
======================================================
9. Interview Questions
======================================================

1. Q: Can an object's keys be Numbers or Booleans?
   A: Under the hood, JavaScript automatically converts ALL object keys to Strings (or Symbols).

2. Q: What happens if you try to access a property that doesn't exist?
   A: It returns `undefined`. It does NOT throw an error.

3. Q: How do you check if a property exists in an object?
   A: Using the `in` operator (e.g., `"make" in car`) or `car.hasOwnProperty("make")`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an object `student` with `name`, `grade`, and `age`.
Exercise 2: Access and log the student's name using dot notation.
Exercise 3: Access and log the student's grade using bracket notation.
Exercise 4: Add a new property `isGraduating` set to `true`.
Exercise 5: Delete the `age` property.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Objects group related state (variables) together using Key:Value pairs. 
Use dot notation to access properties, and bracket notation when keys are dynamic.
*/
