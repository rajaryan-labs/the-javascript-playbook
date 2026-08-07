//////////////////////////////////////////////////////
// 02. Array Destructuring
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Just like Object Destructuring unpacks properties based on their Key Name,
Array Destructuring unpacks elements based on their Position (Index).
*/

/*
======================================================
2. Why do we use it?
======================================================

It saves us from writing `const first = arr[0]; const second = arr[1];`.
It is especially heavily used in React (e.g., the `useState` hook returns an array that you immediately destructure).
*/

/*
======================================================
3. Syntax
======================================================

const [var1, var2] = arrayName;
*/

/*
======================================================
4. Examples
======================================================
*/

const runners = ["Usain", "Tyson", "Yohan"];

// --- Example 1: Basic Destructuring ---
// Variable names can be whatever you want. It maps based on ORDER.
const [gold, silver, bronze] = runners;

console.log("Gold medal:", gold);     // Usain
console.log("Silver medal:", silver); // Tyson

// --- Example 2: Skipping Items ---
// If you only want the 1st and 3rd item, leave an empty space with a comma!
const [firstPlace, , thirdPlace] = runners;

console.log("Third place:", thirdPlace); // Yohan

// --- Example 3: Using Rest with Destructuring ---
// You can grab the first item, and put the rest into a new array.
const scores = [99, 85, 72, 60];
const [highestScore, ...otherScores] = scores;

console.log("Highest:", highestScore); // 99
console.log("Others:", otherScores);   // [85, 72, 60]

/*
======================================================
5. Output
======================================================

Gold medal: Usain
Silver medal: Tyson
Third place: Yohan
Highest: 99
Others: [ 85, 72, 60 ]
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to grab a specific item by name like an object.
const { Usain } = runners; // Undefined! Arrays don't have a property named Usain.

Correct Example:
Arrays destructure by INDEX (order). Use brackets `[]`.
const [Usain] = runners; // Grabs the first item, regardless of its value.
*/

/*
======================================================
7. Best Practices
======================================================

- Use array destructuring when a function returns an array of multiple values that you need to use immediately.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Swapping two variables!
// Usually you need a temporary 3rd variable to do this. With destructuring, it's one line.

let player1 = "Mario";
let player2 = "Luigi";

console.log("Before swap:", player1, player2);

// We create an array of [player2, player1] and immediately destructure it back into player1, player2!
[player1, player2] = [player2, player1];

console.log("After swap:", player1, player2); // Luigi Mario


/*
======================================================
9. Interview Questions
======================================================

1. Q: How do you swap two variables without a temporary third variable?
   A: Using array destructuring: `[a, b] = [b, a]`.

2. Q: What happens if you destructure more variables than there are items in the array?
   A: The extra variables will be assigned `undefined`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an array `RGB = ["Red", "Green", "Blue"]`.
Exercise 2: Destructure it into three variables: `r`, `g`, and `b`. Log them.
Exercise 3: Create an array `nums = [10, 20, 30, 40]`. 
Exercise 4: Destructure the FIRST number into `firstNum`, and put the rest of the numbers into an array called `remaining` using the rest operator.
Exercise 5: Log both `firstNum` and `remaining`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Array destructuring `[a, b] = arr` unpacks data based on index/order.
It is great for grabbing specific items quickly, using the rest operator, or swapping variables.
*/
