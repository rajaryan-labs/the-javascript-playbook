//////////////////////////////////////////////////////
// 04. Type Conversion (Type Casting)
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Type Conversion (or Type Casting) is the process of converting one data type into another.
For example, turning the String "100" into the Number 100.

There are two types:
1. Implicit (Type Coercion): JavaScript does it automatically behind the scenes.
2. Explicit: You (the developer) manually convert it using built-in functions.
*/

/*
======================================================
2. Why do we use it?
======================================================

User input from HTML forms or `prompt()` always comes in as a String.
If a user enters "5" for their age, and you want to add 1 to it next year,
doing "5" + 1 gives you "51", not 6!
We must convert it to a Number first.
*/

/*
======================================================
3. Syntax
======================================================

Explicit conversion functions:
- To String: `String(value)` or `value.toString()`
- To Number: `Number(value)` or `parseInt(value)` or `parseFloat(value)`
- To Boolean: `Boolean(value)`
*/

/*
======================================================
4. Examples
======================================================
*/

// --- EXPLICIT CONVERSION (You do it manually) ---

let val;

// Number to String
val = String(555);
// OR
val = (555).toString();

// String to Number
val = Number("5"); 
val = parseInt("100.55");   // Parses as integer: 100
val = parseFloat("100.55"); // Parses as float (decimal): 100.55

// Boolean to Number
val = Number(true);  // Returns 1
val = Number(false); // Returns 0

// Anything to Boolean
val = Boolean(1);       // true
val = Boolean(0);       // false
val = Boolean("Hello"); // true
val = Boolean("");      // false

// --- IMPLICIT CONVERSION / COERCION (JS does it for you) ---

const val1 = String(5);
const val2 = 6;
const sum = val1 + val2; // JS implicitly converts the Number 6 into a String!

console.log("Sum:", sum); 
console.log("Type of sum:", typeof sum);

/*
======================================================
5. Output
======================================================

Sum: 56
Type of sum: string

Explanation:
Because we used the `+` operator with a string, JS decided to concatenate them rather than do math. 
"5" + 6 = "56".
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to parse text into a number.
let broken = Number("Hello");
console.log(broken); // NaN (Not a Number)

Correct Example:
Checking if something is actually a number before doing math on it.
*/

/*
======================================================
7. Best Practices
======================================================

- AVOID Implicit Coercion. Always be explicit so your code is readable.
- If you are expecting a number, manually convert it using `Number()` or `parseInt()`.
- Use the Unary Plus operator `+` as a quick shorthand to convert strings to numbers. 
  Example: `let x = +"5"; // x is now number 5`
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Simulating data received from an HTML input field
let htmlInputWeight = "150.5"; 

// We want to calculate 10% of their weight for a fitness goal.
// First, we must convert it.
let weightAsNumber = parseFloat(htmlInputWeight);

let goalWeight = weightAsNumber - (weightAsNumber * 0.10);
console.log("Your goal weight is:", goalWeight);

/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between `parseInt()` and `parseFloat()`?
   A: `parseInt` removes decimals (returns whole number). `parseFloat` keeps decimals.

2. Q: What does `Number("Hello")` return?
   A: NaN (Not-A-Number). Interestingly, `typeof NaN` is `"number"`.

3. Q: What is the difference between explicit and implicit conversion?
   A: Explicit is when the programmer writes code to cast it (e.g., `String(5)`). Implicit is when the JS engine does it automatically (e.g., `"5" + 2 = "52"`).

4. Q: What are "Truthy" and "Falsy" values?
   A: When converted to a Boolean, 6 specific values evaluate to `false` (Falsy): `0`, `""`, `null`, `undefined`, `NaN`, `false`. Everything else in JS is Truthy.

5. Q: What happens if you do `"5" - 2`?
   A: It outputs `3` (Number). The `-` operator only does math, so JS implicitly converts the string `"5"` to a Number. (Unlike `+` which concatenates strings).
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Convert the number `99` to a string and log its type.
Exercise 2: Convert the string `"3.14"` to a float and log it.
Exercise 3: Convert the string `"3.14"` to an integer (using `parseInt`) and log it.
Exercise 4: Coercion test: Log the result of `"10" * "10"`. (Guess first!)
Exercise 5: Use `Boolean()` on the string `"false"`. Does it return true or false? Why?

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Type Conversion changes data from one format to another.
Be careful with the `+` operator as it triggers implicit string concatenation.
Always explicitly convert user input to the correct type before processing it.
*/
