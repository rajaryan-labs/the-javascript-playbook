//////////////////////////////////////////////////////
// 06. Spread Operator
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

The Spread Operator (`...`) looks EXACTLY like the Rest parameter, but it does the exact OPPOSITE.
Instead of gathering loose elements into an array, 
it takes an array (or object) and "spreads" (unpacks) its elements into loose pieces.
*/

/*
======================================================
2. Why do we use it?
======================================================

- To easily copy arrays and objects (avoiding reference bugs).
- To combine (merge) multiple arrays or objects together.
- To pass an array of numbers into a function that expects individual arguments (like `Math.max()`).
*/

/*
======================================================
3. Syntax
======================================================

const newArray = [...oldArray];
const mergedArray = [...arr1, ...arr2];
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Spreading an Array into a Function
const numbers = [23, 55, 9, 87, 12];
// Math.max expects loose numbers: Math.max(1, 2, 3)
// Math.max(numbers) would result in NaN.
// We use Spread to unpack the array!
const highest = Math.max(...numbers); 
console.log("Highest number is:", highest);

// Example 2: Copying an Array
const original = ["Apples", "Bananas"];
// const copy = original; // BAD! This creates a reference, not a copy.
const copy = [...original]; // GOOD! True clone.
copy.push("Oranges"); // Doesn't affect original!

console.log("Original:", original);
console.log("Copy:", copy);

// Example 3: Merging Arrays
const meats = ["Steak", "Chicken"];
const veggies = ["Carrot", "Broccoli"];
const fullMeal = [...meats, "Rice", ...veggies];
console.log("Full Meal:", fullMeal);

// Example 4: Spreading Objects (ES2018)
const userBasic = { name: "John", age: 30 };
const userAdvanced = { ...userBasic, role: "Admin" };
console.log("User Data:", userAdvanced);

/*
======================================================
5. Output
======================================================

Highest number is: 87
Original: [ 'Apples', 'Bananas' ]
Copy: [ 'Apples', 'Bananas', 'Oranges' ]
Full Meal: [ 'Steak', 'Chicken', 'Rice', 'Carrot', 'Broccoli' ]
User Data: { name: 'John', age: 30, role: 'Admin' }
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Confusing Rest and Spread. 
function func(...args) // This is REST (gathering).
Math.max(...args) // This is SPREAD (unpacking).

Correct Example:
Remember: 
- Inside function DEFINITION parameters = REST.
- Inside function CALLS or Array/Object brackets = SPREAD.
*/

/*
======================================================
7. Best Practices
======================================================

- Use Spread to clone arrays/objects instead of old methods like `Object.assign()` or `Array.slice()`.
- Note that Spread creates a "Shallow Copy". If you have an array of objects, the objects inside are still referenced. (Deep cloning requires `structuredClone()` or JSON methods).
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Redux/React State Management relies heavily on Spread.
// You never modify state directly; you spread the old state and overwrite the changes.

const state = {
    user: "Alice",
    isLoggedIn: true,
    theme: "light"
};

// User clicks "Dark Mode" button
const newState = {
    ...state,        // Bring in all old properties
    theme: "dark"    // Overwrite just the theme
};

console.log(newState);


/*
======================================================
9. Interview Questions
======================================================

1. Q: How does Spread differ from Rest?
   A: Spread unpacks iterables into individual elements. Rest bundles individual elements into an array.

2. Q: Does the Spread operator perform a deep clone or shallow clone?
   A: Shallow clone. 1st-level properties are copied, but nested objects/arrays retain their memory references.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an array `arr1 = [1, 2, 3]`.
Exercise 2: Create a second array `arr2` that contains `4, 5`, and spreads `arr1` at the end. Log it.
Exercise 3: Create an object `person = { name: "Bob" }`.
Exercise 4: Create a new object `employee` that spreads `person` and adds `job: "Builder"`. Log it.
Exercise 5: Use `Math.min()` and the spread operator to find the lowest number in `[99, 42, 12, 105]`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

The Spread operator `...` unpacks arrays and objects. 
It is the standard, modern way to clone and merge data in JavaScript without mutating the original variables.
*/
