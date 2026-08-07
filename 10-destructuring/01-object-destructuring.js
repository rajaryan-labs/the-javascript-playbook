//////////////////////////////////////////////////////
// 01. Object Destructuring
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Destructuring (introduced in ES6) is a special syntax that allows us to "unpack" 
properties from objects into distinct, standalone variables.
*/

/*
======================================================
2. Why do we use it?
======================================================

It drastically reduces boilerplate code. 
Instead of writing `user.name`, `user.age`, `user.email` over and over again,
you can extract them into clean variables (`name`, `age`) in one line of code.
*/

/*
======================================================
3. Syntax
======================================================

const { propertyName } = objectName;
*/

/*
======================================================
4. Examples
======================================================
*/

const developer = {
    firstName: "Ada",
    lastName: "Lovelace",
    language: "JavaScript",
    experience: 5
};

// --- The Old Way (Pre-ES6) ---
// const firstName = developer.firstName;
// const language = developer.language;

// --- The New Way (Destructuring) ---
// We pull out exactly what we want into their own variables.
const { firstName, language } = developer;

console.log("First Name:", firstName);
console.log("Language:", language);


// --- Example 2: Renaming variables while destructuring ---
// What if we already have a variable called `firstName`? We can rename it!
const { firstName: codersName, experience } = developer;

console.log("Renamed Variable:", codersName); // Ada


// --- Example 3: Default values ---
// If the property doesn't exist, we can set a default fallback.
const { github = "Not provided" } = developer;

console.log("Github link:", github); 


/*
======================================================
5. Output
======================================================

First Name: Ada
Language: JavaScript
Renamed Variable: Ada
Github link: Not provided
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to destructure a property name that doesn't exist (without a default).
const { age } = developer;
console.log(age); // undefined! 

Correct Example:
Make sure you type the exact property key name inside the `{}`.
*/

/*
======================================================
7. Best Practices
======================================================

- Use destructuring heavily when accepting Objects as function parameters. It makes it instantly obvious what data the function requires.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Destructuring Function Parameters (EXTREMELY common in React)

// Instead of: function displayUser(user) { console.log(user.name); }
// We destructure right in the parameter list!
function displayUser({ firstName, language }) {
    console.log(`User ${firstName} codes in ${language}.`);
}

displayUser(developer);


/*
======================================================
9. Interview Questions
======================================================

1. Q: Does destructuring an object modify the original object?
   A: No. It simply copies the values into new variables. The original object is untouched.

2. Q: Can you destructure deeply nested objects?
   A: Yes. `const { address: { city } } = user;` extracts `city` from the nested `address` object.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create an object `car = { make: "Ford", model: "Mustang", year: 1969 }`.
Exercise 2: Destructure `make` and `model` from the `car` object.
Exercise 3: Log the variables to ensure it worked.
Exercise 4: Destructure a property called `color` from `car`, but give it a default value of `"Red"`. Log it.
Exercise 5: Write a function `printCar({ year })` that takes the object and logs just the year. Call `printCar(car)`.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Object destructuring `{ key } = obj` is a clean way to extract data from objects into variables.
You can rename variables, set defaults, and use them directly in function parameters.
*/
