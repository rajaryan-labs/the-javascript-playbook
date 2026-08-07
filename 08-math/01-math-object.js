//////////////////////////////////////////////////////
// 01. The Math Object
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

`Math` is a built-in object in JavaScript that has properties and methods 
for mathematical constants and functions.
Unlike other global objects (like Date), `Math` is not a constructor. 
All properties and methods of `Math` are static, meaning you just call `Math.methodName()`.
*/

/*
======================================================
2. Why do we use it?
======================================================

We use it whenever standard operators (`+`, `-`, `*`, `/`) aren't enough.
If you need to round a number, find the maximum in a list, or generate a random number 
for a dice game, the `Math` object has you covered.
*/

/*
======================================================
3. Syntax
======================================================

Math.methodName(value);
Math.PROPERTY_NAME;
*/

/*
======================================================
4. Examples
======================================================
*/

// 1. Math Properties (Constants)
console.log("Pi is:", Math.PI);

// 2. Rounding Methods
console.log("Round 4.5:", Math.round(4.5)); // 5 (Rounds to nearest integer)
console.log("Ceil 4.1:", Math.ceil(4.1));   // 5 (Always rounds UP)
console.log("Floor 4.9:", Math.floor(4.9)); // 4 (Always rounds DOWN)
console.log("Trunc 4.9:", Math.trunc(4.9)); // 4 (Simply removes decimals)

// 3. Min and Max
console.log("Max:", Math.max(10, 50, 30)); // 50
console.log("Min:", Math.min(10, 50, 30)); // 10

// 4. Random Numbers
// Math.random() generates a decimal between 0 (inclusive) and 1 (exclusive).
console.log("Random decimal:", Math.random());

/*
======================================================
5. Output
======================================================

Pi is: 3.141592653589793
Round 4.5: 5
Ceil 4.1: 5
Floor 4.9: 4
Trunc 4.9: 4
Max: 50
Min: 10
Random decimal: 0.8372648...
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to create a new Math object.
let m = new Math(); // TypeError: Math is not a constructor

Correct Example:
Just use it directly.
let num = Math.round(5.5);
*/

/*
======================================================
7. Best Practices
======================================================

- Use `Math.floor()` when generating random integers, as it ensures an even distribution compared to `Math.round()`.
- Use the Spread Operator `...` to pass an array into `Math.max()` or `Math.min()`.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Generating a random number between 1 and 10 (Like rolling a 10-sided die)
function rollDie() {
    // 1. Math.random() gives e.g. 0.45
    // 2. Multiply by 10 gives 4.5
    // 3. Math.floor gives 4
    // 4. Add 1 gives 5
    const randomDecimal = Math.random();
    const result = Math.floor(randomDecimal * 10) + 1;
    return result;
}

console.log("You rolled a:", rollDie());
console.log("You rolled a:", rollDie());


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between `Math.floor()` and `Math.trunc()`?
   A: For positive numbers, they are the same. But for negative numbers, `Math.floor(-4.2)` goes down to `-5`, while `Math.trunc(-4.2)` just chops off the decimal, leaving `-4`.

2. Q: How do you find the maximum value in an array `[1,2,3]`?
   A: `Math.max(...[1,2,3])` using the spread operator.

3. Q: Can `Math.random()` ever return exactly 1?
   A: No. It returns a number from 0 up to, but NOT including, 1.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Use `Math.round()` to round `99.4`.
Exercise 2: Use `Math.ceil()` to round `99.4`. Notice the difference.
Exercise 3: Write a function `getRandom100()` that returns a random integer between 1 and 100.
Exercise 4: Create an array `[4, 8, 15, 16, 23, 42]` and use `Math.max()` with the spread operator to find the highest number.
Exercise 5: Find the square root of 64 using `Math.sqrt()`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

The `Math` object provides static methods for complex mathematical operations.
The most commonly used are rounding methods and `Math.random()`.
*/
