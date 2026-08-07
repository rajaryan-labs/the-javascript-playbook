//////////////////////////////////////////////////////
// 01. Array Basics
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

An Array is a special type of variable that can hold more than one value at a time.
Think of it as a list.
Arrays are ordered, meaning every item is assigned a numbered index starting at 0.
*/

/*
======================================================
2. Why do we use it?
======================================================

If you have a list of 100 users, creating 100 variables (`user1`, `user2`) is impossible to manage.
An array allows you to store all 100 users in a single variable: `users`, 
and you can loop through them easily!
*/

/*
======================================================
3. Syntax
======================================================

const arr = [item1, item2, item3];
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Creating an Array
const fruits = ["Apple", "Banana", "Cherry"];

// Example 2: Accessing items (Zero-Indexed!)
console.log("First item:", fruits[0]); // Apple
console.log("Third item:", fruits[2]); // Cherry

// Example 3: Finding the length of an array
console.log("Number of fruits:", fruits.length);

// Example 4: Modifying an element
fruits[1] = "Blueberry"; // Replaces Banana with Blueberry
console.log("Modified Array:", fruits);

// Example 5: Arrays can hold mixed data types (Though it's generally avoided)
const mixed = ["String", 42, true, { name: "Bob" }, [1, 2]];
console.log("Object inside array:", mixed[3].name);

/*
======================================================
5. Output
======================================================

First item: Apple
Third item: Cherry
Number of fruits: 3
Modified Array: [ 'Apple', 'Blueberry', 'Cherry' ]
Object inside array: Bob
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to get the last item by using `.length`.
const lastItem = fruits[fruits.length]; // This returns undefined!

Correct Example:
Because arrays start at 0, the last item is ALWAYS `length - 1`.
const lastItem = fruits[fruits.length - 1]; 
// OR the modern ES2022 way:
const last = fruits.at(-1);
*/

/*
======================================================
7. Best Practices
======================================================

- Try to keep arrays homogeneous (holding only one type of data, e.g., all strings, or all numbers). Mixed arrays are prone to bugs.
- Always use `const` to declare arrays so you don't accidentally overwrite the array with a string, but you can still push/pop items.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A basic To-Do list
const todos = ["Wake up", "Drink coffee", "Code"];

console.log("--- My To-Do List ---");
for (let i = 0; i < todos.length; i++) {
    // We add + 1 to 'i' just for display purposes so it says 1, 2, 3 instead of 0, 1, 2
    console.log(`${i + 1}. ${todos[i]}`);
}

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the data type of an Array in JavaScript?
   A: Object. (`typeof [] === "object"`).

2. Q: How do you check if a variable is genuinely an array?
   A: Use `Array.isArray(variable)`.

3. Q: Why do arrays start at index 0?
   A: It comes from C programming, where the index represented the memory offset from the starting address of the array (0 offset means the very first slot).
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an array `colors` containing 3 of your favorite colors.
Exercise 2: Log the 2nd color in the array.
Exercise 3: Change the 1st color to "Black".
Exercise 4: Log the total number of colors using `.length`.
Exercise 5: Use the modern `.at(-1)` method to log the last color.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Arrays are zero-indexed lists. You access items via bracket notation `[index]`.
They are Objects under the hood and have a dynamic `.length` property.
*/
