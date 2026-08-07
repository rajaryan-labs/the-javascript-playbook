//////////////////////////////////////////////////////
// 06. Template Literals
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

Template Literals are a modern ES6 feature that allows you to easily inject variables 
and expressions into strings. They also allow for multi-line strings.

They use backticks ( ` ) instead of single (' ') or double (" ") quotes.
*/

/*
======================================================
2. Why do we use it?
======================================================

Before Template Literals, concatenating (combining) strings and variables was a nightmare.

Old way:
"Hello " + firstName + " " + lastName + ", you have " + messages + " unread messages."

New way (Template Literals):
`Hello ${firstName} ${lastName}, you have ${messages} unread messages.`

It is vastly cleaner and easier to read.
*/

/*
======================================================
3. Syntax
======================================================

`String text ${variableName} more text ${expression}`

The `${}` syntax is called String Interpolation.
*/

/*
======================================================
4. Examples
======================================================
*/

const name = "Tony Stark";
const age = 48;
const job = "Avenger";

// 1. Basic String Interpolation
const greeting = `My name is ${name} and I am an ${job}.`;
console.log(greeting);

// 2. Expressions inside ${}
// You can put ANY valid JavaScript expression inside the brackets.
const nextYear = `Next year, I will be ${age + 1} years old.`;
console.log(nextYear);

// 3. Multi-line Strings
// Previously, you needed to use \n to make a new line. 
// Now, you just press enter.
const html = `
    <div>
        <h1>${name}</h1>
        <p>Age: ${age}</p>
    </div>
`;
console.log(html);

/*
======================================================
5. Output
======================================================

My name is Tony Stark and I am an Avenger.
Next year, I will be 49 years old.

    <div>
        <h1>Tony Stark</h1>
        <p>Age: 48</p>
    </div>

Explanation:
The variables and math were evaluated and injected directly into the string.
The multi-line string preserved our spaces and line breaks exactly as we typed them.
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Trying to use `${}` inside normal quotes.
let text = "Hello ${name}"; // This literally prints "Hello ${name}"

Correct Example:
Always use backticks ( ` ) found above the Tab key on most keyboards.
let text = `Hello ${name}`;
*/

/*
======================================================
7. Best Practices
======================================================

- Stop using `+` for string concatenation if there are more than 2 pieces. Use template literals.
- They are fantastic for generating HTML snippets dynamically in vanilla JS.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Fetching an item from an API (simulated)
const product = "Laptop";
const price = 999.99;
const shipping = 25.00;

// Creating a receipt for the user
const receipt = `
RECEIPT
------------------------
Item:     ${product}
Price:    $${price}
Shipping: $${shipping}
------------------------
TOTAL:    $${price + shipping}
`;

console.log(receipt);


/*
======================================================
9. Interview Questions
======================================================

1. Q: What character is used for Template Literals?
   A: Backticks ( ` ).

2. Q: What is the term for injecting variables into a string like `${variable}`?
   A: String Interpolation.

3. Q: Can I put a function call inside a template literal?
   A: Yes! You can put any valid JS expression: `${getUserName()}`.

4. Q: How do you write a multi-line string in ES5 (before template literals)?
   A: You had to use the newline character `\n` or escape the line break with a backslash `\`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create variables `city` and `country`. 
Exercise 2: Use a template literal to log "I live in [city], [country]".
Exercise 3: Write a template literal that evaluates math: `2 + 2 = ${2+2}`.
Exercise 4: Create a multi-line string containing a short poem and log it.
Exercise 5: Create a variable `isMember = true`. Inside a template literal, use a ternary operator to output "Discount Applied" if true, and "Full Price" if false. (Hint: `${isMember ? 'Yes' : 'No'}`).

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

Template Literals make string manipulation a breeze. 
Use backticks, inject variables with `${}`, and enjoy easy multi-line strings!
*/
