//////////////////////////////////////////////////////
// 01. Export and Import (Modules)
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Modules allow you to break your JavaScript code into multiple, smaller files.
You can `export` variables, functions, or classes from one file, 
and `import` them into another file.
*/

/*
======================================================
2. Why do we use it?
======================================================

Imagine a huge application with 10,000 lines of code. 
Putting it all in `app.js` would be an unreadable nightmare.
With modules, you can have a `user.js` file, a `math.js` file, and a `database.js` file, 
and just import what you need, when you need it. It keeps code organized.
*/

/*
======================================================
3. Syntax
======================================================

// Exporting (In File A)
export const name = "Alice";
export default function doSomething() {}

// Importing (In File B)
import doSomething, { name } from './fileA.js';
*/

/*
======================================================
4. Examples
======================================================

Note: To run this file in Node.js, you usually need to tell Node that you are using ES6 Modules.
You can do this by naming your files `.mjs` or setting `"type": "module"` in package.json.
(Since we are just reading/simulating here, understand the syntax below).
*/

// --- 1. Importing a DEFAULT export ---
// Notice there are NO curly braces `{}` around `multiply`.
// We can actually name it whatever we want here (e.g., `import multi from ...`).
import multiply from './mathUtils.js';

// --- 2. Importing NAMED exports ---
// Notice we MUST use curly braces `{}`, and the names MUST match exactly what was exported.
import { add, subtract, PI } from './mathUtils.js';

console.log("Using imported PI:", PI);
console.log("Adding 5 + 5:", add(5, 5));
console.log("Subtracting 10 - 2:", subtract(10, 2));
console.log("Multiplying 4 * 4 (Default export):", multiply(4, 4));

/*
======================================================
5. Output
======================================================

Using imported PI: 3.14159
Adding 5 + 5: 10
Subtracting 10 - 2: 8
Multiplying 4 * 4 (Default export): 16
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Forgetting the `./` when importing your own files.
import { add } from 'mathUtils.js'; // Node will look for an NPM package named mathUtils!

Correct Example:
ALWAYS use `./` or `../` to tell JS it is a local file.
import { add } from './mathUtils.js';
*/

/*
======================================================
7. Best Practices
======================================================

- Use Default Exports for the primary function/class of a file (e.g., `User` class in `User.js`).
- Use Named Exports for utility files that contain many small helper functions (like `mathUtils.js`).
- Keep your imports organized at the very top of your file.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// In React, almost every file starts with imports:
// import React, { useState, useEffect } from 'react';
// import HeaderComponent from './components/Header.js';

// Then you use them to build your app!
console.log("Modules make big applications possible by splitting code into pieces.");


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is the difference between Default and Named exports?
   A: A file can have only ONE Default export, imported without `{}`. It can have infinite Named exports, imported with `{}` and exact names.

2. Q: What does ES6 stand for in the context of modules?
   A: ES6 introduced standard JavaScript Modules (ESM) in 2015. Before that, Node.js used CommonJS (`require()` and `module.exports`).

3. Q: Can I rename a named export when I import it?
   A: Yes, using the `as` keyword: `import { add as additionFunction } from './mathUtils.js'`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Open `mathUtils.js` and look at how things are exported.
Exercise 2: Write an import statement to import ONLY `PI` from `mathUtils.js`.
Exercise 3: Write an import statement to import the default `multiply` function.
Exercise 4: Imagine a file `config.js` has `export const API_KEY = "123"`. Write the import statement for it.
Exercise 5: What is the syntax error here: `import add from './mathUtils.js';`? (Hint: add was a named export, not default).

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Modules split our code into manageable files.
Export variables/functions to share them, and Import them where they are needed.
*/
