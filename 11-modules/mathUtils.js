//////////////////////////////////////////////////////
// mathUtils.js (Module Example)
//////////////////////////////////////////////////////

/*
This is a supporting file for 01-export-import.js.
It contains some basic math functions that we want to SHARE with other files.
*/

// 1. NAMED EXPORTS
// By putting the word `export` in front of the variable/function, 
// we make it available to be imported by other files.
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

// 2. DEFAULT EXPORT
// A file can have ONE default export. This is usually the main thing the file does.
export default function multiply(a, b) {
    return a * b;
}
