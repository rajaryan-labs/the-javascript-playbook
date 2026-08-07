//////////////////////////////////////////////////////
// 02. Data Types
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Data Types specify what KIND of data can be stored and manipulated.
JavaScript has two main categories of data types:
1. Primitive Types (Simple data)
2. Reference Types (Complex data/Objects)

The 7 Primitive Types:
1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. Symbol (ES6)
7. BigInt (ES2020)
*/

/*
======================================================
2. Why do we use it?
======================================================

Without data types, the computer wouldn't know how to handle data safely.
For example, adding two Numbers (5 + 5) equals 10.
But adding two Strings ("5" + "5") equals "55".
The Data Type determines the behavior!
*/

/*
======================================================
3. Syntax
======================================================

We can find out the data type of a variable using the `typeof` operator.
Syntax: typeof <variable>
*/

/*
======================================================
4. Examples
======================================================
*/

// --- PRIMITIVES ---

// 1. String (Text)
let name = "John Doe"; 

// 2. Number (Integers and Decimals)
let age = 30;
let temp = 98.6;

// 3. Boolean (True or False)
let hasKids = true;

// 4. Undefined (Declared, but no value assigned yet)
let car; 

// 5. Null (Intentional empty value)
let bankBalance = null; 

// 6. Symbol (Unique identifier)
let sym = Symbol();

// 7. BigInt (For very, very large numbers)
let hugeNumber = 9007199254740991n; 

// --- REFERENCE TYPES (Covered deeper later) ---

// Array
let hobbies = ["movies", "music"];

// Object literal
let address = {
    city: "Boston",
    state: "MA"
};

/*
======================================================
5. Output
======================================================
*/

console.log(typeof name);         // "string"
console.log(typeof age);          // "number"
console.log(typeof hasKids);      // "boolean"
console.log(typeof car);          // "undefined"
console.log(typeof bankBalance);  // "object" -> THIS IS A FAMOUS JAVASCRIPT BUG!
console.log(typeof hobbies);      // "object"

/*
Explanation:
`typeof null` returning "object" is a historic bug in JavaScript from 1995.
It was never fixed because fixing it would break millions of older websites!
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
let zipCode = 02134; // Leading zeros can cause numbers to be treated as Octal (base 8)

Correct Example:
let zipCode = "02134"; // Zip codes, phone numbers, and IDs should usually be Strings!
*/

/*
======================================================
7. Best Practices
======================================================

- Use Strings for data that you will never do Math on (like Phone Numbers).
- Understand the difference between `null` and `undefined`.
  - `undefined` means the system hasn't given it a value.
  - `null` means YOU (the developer) intentionally made it empty.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A typical user profile in an application uses many data types:
let user = {
    username: "cooldev99",      // String
    age: 25,                    // Number
    isActive: true,             // Boolean
    lastLogin: null,            // Null (hasn't logged in recently)
    favoriteColors: ["red"]     // Reference (Array)
};

console.log("Is user active?", user.isActive);

/*
======================================================
9. Interview Questions
======================================================

1. Q: Is JavaScript dynamically or statically typed?
   A: Dynamically typed. You don't have to specify `String name = "John"`. JS figures it out at runtime.

2. Q: What are the primitive data types in JS?
   A: String, Number, Boolean, Null, Undefined, Symbol, BigInt.

3. Q: What is the `typeof null` bug?
   A: `typeof null` returns `"object"`. It's a legacy bug from the first version of JS.

4. Q: What is the difference between primitive and reference types in memory?
   A: Primitives are stored on the Stack (accessed by value). Reference types are stored on the Heap (accessed by reference/memory address).

5. Q: How is `undefined` different from `not defined`?
   A: `undefined` is a type/value given to declared variables. `not defined` is a ReferenceError thrown when a variable doesn't exist at all.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a variable holding a string and check its type using `typeof`.
Exercise 2: Create a variable holding a boolean and log it.
Exercise 3: Declare a variable without assigning a value. Log its type.
Exercise 4: Assign `null` to a variable. Log its type.
Exercise 5: Try adding a Number and a String together (e.g., `10 + " apples"`). Log the result. What data type is the result?

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Data types define the nature of data. Primitives are simple values stored on the stack.
Always remember the difference between undefined (system default) and null (developer intended empty).
*/
