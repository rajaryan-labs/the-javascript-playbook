//////////////////////////////////////////////////////
// 02. Switch Statements
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

The `switch` statement is another way to make decisions in code.
It is an alternative to writing a very long chain of `if / else if` statements,
especially when you are checking the same variable against many specific values.
*/

/*
======================================================
2. Why do we use it?
======================================================

If you need to check if `day === "Monday"`, `day === "Tuesday"`, `day === "Wednesday"`, etc.
Writing `else if` 7 times is ugly and hard to read.
A switch statement is cleaner and sometimes slightly faster for the JS engine to execute.
*/

/*
======================================================
3. Syntax
======================================================

switch(expression) {
    case value1:
        // code to run
        break;
    case value2:
        // code to run
        break;
    default:
        // code to run if nothing matches
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Basic Switch
const color = "red";

switch (color) {
    case "blue":
        console.log("Color is blue");
        break;
    case "red":
        console.log("Color is red");
        break;
    case "green":
        console.log("Color is green");
        break;
    default:
        console.log("Color is unknown");
}

// Example 2: Grouping Cases (Multiple cases sharing code)
const day = "Saturday";

switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("It's a weekday. Go to work!");
        break;
    case "Saturday":
    case "Sunday":
        console.log("It's the weekend! Relax.");
        break;
    default:
        console.log("Invalid day.");
}

/*
======================================================
5. Output
======================================================

Color is red
It's the weekend! Relax.

Explanation:
The engine takes the variable (`color`) and looks for a matching `case`.
Once found, it executes the code.
The `break` keyword tells it to STOP looking and exit the switch block.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example (Forgetting the break keyword!):
switch(num) {
    case 1: console.log("One");
    case 2: console.log("Two");
}
// If num is 1, it will print "One" AND "Two". This is called "Fall-through".

Correct Example:
ALWAYS include `break;` at the end of your cases unless you intentionally want a fall-through.
*/

/*
======================================================
7. Best Practices
======================================================

- Use `switch` when checking the exact value of ONE variable.
- Use `if/else` when checking complex logic (e.g., `age > 18 && hasMoney === true`).
- Always include a `default` case to catch unexpected values!
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Handling HTTP Status Codes from an API
const statusCode = 404;

switch (statusCode) {
    case 200:
        console.log("Success! Data loaded.");
        break;
    case 201:
        console.log("Success! New resource created.");
        break;
    case 400:
        console.log("Bad Request. Check your inputs.");
        break;
    case 404:
        console.log("Error 404: Page not found.");
        break;
    case 500:
        console.log("Server Error. Try again later.");
        break;
    default:
        console.log("Unknown status received: " + statusCode);
}

/*
======================================================
9. Interview Questions
======================================================

1. Q: Does a switch statement use loose (`==`) or strict (`===`) comparison?
   A: Strict comparison (`===`). The type and value must both match exactly.

2. Q: What is "fall-through" in a switch statement?
   A: It happens when you omit the `break` keyword. Execution falls through to the next case and runs that code too, ignoring the next case's condition.

3. Q: Can you use expressions inside a case (like `case x > 5:`)?
   A: Technically yes, if you do `switch(true)`, but it's an anti-pattern. If you need complex expressions, use an `if/else`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a variable `role = "admin"`.
Exercise 2: Write a switch statement for `role`.
Exercise 3: If role is "admin", log "Full access".
Exercise 4: If role is "editor", log "Can edit posts".
Exercise 5: Add a default case that logs "Guest access only".

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

The `switch` statement is perfect for testing one variable against many specific, exact values.
Always remember to use the `break` keyword!
*/
