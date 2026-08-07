//////////////////////////////////////////////////////
// 07. Callbacks
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

A Callback is a function passed as an argument INTO another function.
The outer function can then execute (or "call back") that function at a specific time.

Because JavaScript treats functions as "First-Class Citizens", they can be passed around 
just like strings, numbers, or objects.
*/

/*
======================================================
2. Why do we use it?
======================================================

Callbacks are crucial for Asynchronous JavaScript.
If you need to fetch data from the internet (which takes 2 seconds), you don't want 
your entire website to freeze while waiting.
Instead, you pass a "callback function". JS says: "I'll go fetch the data in the background. 
When I'm done, I will execute your callback function with the data!"
*/

/*
======================================================
3. Syntax
======================================================

function outerFunction(data, callbackFunction) {
    // do something with data
    callbackFunction();
}
*/

/*
======================================================
4. Examples
======================================================
*/

// Example 1: Synchronous Callback
function sayHello(name) {
    console.log(`Hello, ${name}!`);
}

function processUserInput(callback) {
    const name = "Alice"; // Simulating user input
    callback(name);       // We execute the passed-in function here!
}

// We pass `sayHello` WITHOUT parentheses. We don't want to run it NOW. 
// We want `processUserInput` to run it later.
processUserInput(sayHello);


// Example 2: Anonymous Inline Callback
// Often, we don't bother naming the callback function. We just write it directly in the arguments.
processUserInput(function(name) {
    console.log(`Goodbye, ${name}!`);
});

// Example 3: Asynchronous Callback using built-in setTimeout
console.log("1. Starting timer...");

setTimeout(() => {
    console.log("3. Two seconds have passed! (Inside callback)");
}, 2000);

console.log("2. Timer started. Code continues running...");

/*
======================================================
5. Output
======================================================

Hello, Alice!
Goodbye, Alice!
1. Starting timer...
2. Timer started. Code continues running...
3. Two seconds have passed! (Inside callback)

Explanation:
Notice the order of the timer logs. The JS engine didn't wait at line 3. 
It pushed the callback to the background, ran line 2, and then executed the callback 2 seconds later.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Executing the callback when you pass it!
processUserInput(sayHello()); // ERROR: You executed it immediately. processUserInput gets `undefined`.

Correct Example:
Pass the function reference (the name without parentheses).
processUserInput(sayHello);
*/

/*
======================================================
7. Best Practices
======================================================

- Avoid "Callback Hell" (Deeply nested callbacks). E.g., a callback inside a callback inside a callback. 
  It makes code unreadable. (We fix this later with Promises and Async/Await).
- Use Arrow Functions for inline callbacks to make the code cleaner.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Simulating a database query
function getUserFromDatabase(id, onSuccess) {
    console.log(`Searching database for user ${id}...`);
    
    // Simulate database delay of 1 second
    setTimeout(() => {
        const user = { id: id, username: "ProGamer" };
        onSuccess(user); // Execute the callback and pass the data!
    }, 1000);
}

// Calling the function and providing the callback logic
getUserFromDatabase(99, (userData) => {
    console.log("Data received! Updating UI...");
    console.log("Username is:", userData.username);
});


/*
======================================================
9. Interview Questions
======================================================

1. Q: What is a callback function?
   A: A function passed as an argument to another function, to be executed later.

2. Q: Why do we need callbacks?
   A: To control the flow of asynchronous operations, ensuring certain code doesn't run until a task (like an API call) finishes.

3. Q: What is "Callback Hell"?
   A: When multiple asynchronous operations depend on each other, resulting in heavily nested callbacks forming a "Pyramid of Doom", making code hard to read and maintain.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Write a function `calculate(a, b, callback)`. Inside, run `callback(a, b)`.
Exercise 2: Write an `add` function that takes two numbers and logs their sum.
Exercise 3: Call `calculate(10, 5, add)`.
Exercise 4: Call `calculate` again, but this time pass an anonymous arrow function that logs the subtraction of `a` and `b`.
Exercise 5: Use `setTimeout` to log "Delayed by 1 second" after 1000 milliseconds.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Callbacks allow us to pass behavior into functions. 
They are the foundation of asynchronous programming in JavaScript, allowing the program to keep running while waiting for slow operations to finish.
*/
