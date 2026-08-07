//////////////////////////////////////////////////////
// 01. The Date Object
//////////////////////////////////////////////////////

/*
======================================================
1. What is it?
======================================================

The `Date` object in JavaScript is used to work with dates and times.
Unlike `Math`, `Date` IS a constructor. You must create a new instance of it 
using the `new` keyword to get the current date/time.
*/

/*
======================================================
2. Why do we use it?
======================================================

Anytime an application needs to know "when" something happened:
- Timestamps on database records.
- Showing a user that a message was sent "2 hours ago".
- Creating calendar or scheduling applications.
*/

/*
======================================================
3. Syntax
======================================================

const now = new Date(); 
*/

/*
======================================================
4. Examples
======================================================
*/

// 1. Get the current date and time
const today = new Date();
console.log("Right now:", today);

// 2. Create a specific date
// Format: new Date(year, monthIndex, day, hours, minutes, seconds)
// Note: Months are ZERO-INDEXED! (0 = January, 11 = December)
const myBirthday = new Date(1995, 10, 15); // Nov 15, 1995
console.log("My Birthday:", myBirthday);

// 3. Create a date from a string
const stringDate = new Date("2024-12-25T10:00:00");
console.log("Christmas 2024:", stringDate);

// 4. Getting specific parts of the date
console.log("Full Year:", today.getFullYear());
console.log("Month (0-11):", today.getMonth()); 
console.log("Day of month (1-31):", today.getDate());
console.log("Day of week (0-6):", today.getDay()); // 0 = Sunday

// 5. Unix Timestamp (Milliseconds since Jan 1, 1970)
console.log("Timestamp:", today.getTime());

/*
======================================================
5. Output
======================================================

Right now: 2026-08-07T... (Depends on when you run it)
My Birthday: 1995-11-15T00:00:00.000Z
Christmas 2024: 2024-12-25T10:00:00.000Z
Full Year: 2026
Month (0-11): 7
Day of month (1-31): 7
Day of week (0-6): 5
Timestamp: 1786111111111
*/

/*
======================================================
6. Common Mistakes
======================================================

Wrong Example:
Forgetting that months are zero-indexed!
const date = new Date(2023, 1, 1); // People think this is Jan 1st. It's actually Feb 1st!

Correct Example:
Use 0 for January.
const date = new Date(2023, 0, 1); 
*/

/*
======================================================
7. Best Practices
======================================================

- Native JS dates can be notoriously difficult to format perfectly across timezones.
- For heavy date-manipulation, developers often use libraries like `date-fns` or `dayjs`, though modern JS provides `Intl.DateTimeFormat` which is very powerful.
*/

/*
======================================================
8. Real-world Example
======================================================
*/

// Creating a localized, human-readable date string for a UI
const eventDate = new Date();

// The Intl object is amazing for formatting dates based on a user's location
const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
}).format(eventDate);

console.log("Formatted for UI:", formattedDate); // "Friday, August 7, 2026"


/*
======================================================
9. Interview Questions
======================================================

1. Q: Why are months zero-indexed in JS Dates, but days of the month are 1-indexed?
   A: It's an old design flaw copied directly from the Java `java.util.Date` implementation in the 1990s.

2. Q: What is the Unix Epoch?
   A: January 1, 1970. JS dates are fundamentally just the number of milliseconds that have passed since this exact moment.

3. Q: How do you get the current timestamp quickly without creating a full Date object?
   A: `Date.now()`.
*/

/*
======================================================
10. Practice Exercises
======================================================

Exercise 1: Create a `new Date()` object and save it to `current`.
Exercise 2: Log the current year using `.getFullYear()`.
Exercise 3: Create a specific Date object for January 1, 2030. (Careful with the month!).
Exercise 4: Log the quick timestamp using `Date.now()`.
Exercise 5: Set the year of your `current` date to 2050 using `current.setFullYear(2050)`. Log the date.

Write your code below!
*/

// --- Your Code Here ---







/*
======================================================
11. Summary
======================================================

The `Date` object handles all time-related data. 
Remember to use `new Date()` and beware of the zero-indexed month trap!
*/
