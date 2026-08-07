//////////////////////////////////////////////////////
// 02. Array Methods
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

JavaScript Arrays come with dozens of built-in functions (methods) to manipulate data.
There are Mutating methods (change the original array) and 
Non-Mutating methods (return a new array).
*/

/*
======================================================
2. Why do we use it?
======================================================

Instead of writing complex `for` loops to search, sort, or filter data,
we can just chain a single built-in array method to do the heavy lifting instantly.
*/

/*
======================================================
3. Syntax
======================================================

array.methodName(arguments);
*/

/*
======================================================
4. Examples
======================================================
*/

const nums = [10, 20, 30];

// --- 1. MUTATING METHODS (Changes original array) ---

// push(): Add to END
nums.push(40); // [10, 20, 30, 40]

// pop(): Remove from END
nums.pop(); // Removes 40. Now: [10, 20, 30]

// unshift(): Add to START
nums.unshift(5); // [5, 10, 20, 30]

// shift(): Remove from START
nums.shift(); // Removes 5. Now: [10, 20, 30]

console.log("After basic mutations:", nums);

// --- 2. NON-MUTATING / HOF METHODS (Returns new array/value) ---

const characters = ["Mario", "Luigi", "Bowser", "Toad"];

// indexOf(): Find the index of a specific item
console.log("Index of Bowser:", characters.indexOf("Bowser")); // 2

// includes(): Check if item exists (Returns true/false)
console.log("Is Peach here?", characters.includes("Peach")); // false

// join(): Turn array into a string
console.log("Characters joined:", characters.join(" - ")); 

// --- 3. THE "BIG THREE" HIGHER-ORDER METHODS ---

// MAP: Transform every item and return a new array
const originalPrices = [10, 20, 30];
const taxedPrices = originalPrices.map(price => price * 1.1);
console.log("Taxed:", taxedPrices);

// FILTER: Keep only items that return `true`
const randomNums = [4, 15, 8, 44, 2];
const overTen = randomNums.filter(num => num > 10);
console.log("Over 10:", overTen); // [15, 44]

// REDUCE: Accumulate all items into a single value
const expenses = [50, 100, 25];
// sum starts at 0. It loops through, adding the expense to the sum.
const total = expenses.reduce((sum, expense) => sum + expense, 0); 
console.log("Total Expenses:", total); // 175

/*
======================================================
5. Output
======================================================

After basic mutations: [ 10, 20, 30 ]
Index of Bowser: 2
Is Peach here? false
Characters joined: Mario - Luigi - Bowser - Toad
Taxed: [ 11, 22, 33 ]
Over 10: [ 15, 44 ]
Total Expenses: 175
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Forgetting that `map` and `filter` RETURN a new array.
let data = [1, 2, 3];
data.map(n => n * 2); 
console.log(data); // Still [1, 2, 3]!

Correct Example:
You must save the result!
let doubled = data.map(n => n * 2);
*/

/*
======================================================
7. Best Practices
======================================================

- Stop using `for` loops for data transformation! Use `.map()`.
- Stop using `for` loops for searching data! Use `.filter()` or `.find()`.
- Memorize `push` (add end) and `pop` (remove end) as they are the most common array mutations.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// A shopping cart on an e-commerce site
const cart = [
    { id: 1, name: "Shirt", price: 20 },
    { id: 2, name: "Pants", price: 50 },
    { id: 3, name: "Hat", price: 15 }
];

// We only want an array of the names for the receipt
const itemNames = cart.map(item => item.name);
console.log("Items purchased:", itemNames.join(", "));

// We want the total checkout price
const checkoutTotal = cart.reduce((sum, item) => sum + item.price, 0);
console.log("Grand Total: $", checkoutTotal);


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between `.map()` and `.forEach()`?
   A: `.map()` returns a brand new array containing the transformed data. `.forEach()` returns `undefined`; it is only used to execute side effects (like logging to console).

2. Q: What does `.filter()` return if no elements match the condition?
   A: An empty array `[]`.

3. Q: Which is faster: `push/pop` or `unshift/shift`?
   A: `push` and `pop` are O(1) (very fast). `unshift` and `shift` are O(N) (slow) because they modify the front of the array, forcing JS to re-index every other element in the array.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an array `[1, 2, 3]`. Use `.push()` to add 4.
Exercise 2: Use `.filter()` on `[10, 20, 30, 40]` to return an array of numbers greater than 25.
Exercise 3: Use `.map()` on `["a", "b", "c"]` to make them uppercase (`item.toUpperCase()`).
Exercise 4: Use `.includes()` to check if `"Z"` is in the array from Ex 3.
Exercise 5: Use `.reduce()` to multiply all numbers in `[2, 3, 4]` together. (Hint: initialize sum at 1, not 0!).

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Array methods are incredibly powerful. 
- `push/pop` mutates the array.
- `map/filter/reduce` are higher-order functions that return new data without destroying the old data.
*/
