// for in loop 
// or...in is used to loop over the enumerable properties (keys) of an Object.
// Key difference from for...of:
// - for...of gives you the VALUE directly.
// - for...in gives you the KEY (or index), and you use obj[key] to get the value.

// ---- Syntax ----
// for (const key in object) {
//     // code to execute using key and object[key]
// }


// // --- 1. Looping over a Plain Object ---
const myObj = {
    js: 'javascript',
    cpp: 'c++',
    rb: 'ruby',
    java: 'java'
}

for (const key in myObj) {
    console.log(key);
    
    
}


// --- 2. Looping over an Array ---
// Arrays are objects under the hood where the keys are index numbers (0, 1, 2...).

const language = ['js', 'cpp', "rb", 'java'];

for (const key in language) {
    // console.log(key); -> prints 0, 1, 2, 3 (the index numbers, not the values)
    console.log(`Index ${key} :- ${language[key]}`);
}


// --- 3. Maps do NOT work with for...in ---
const map = new Map();
map.set('IN', 'India');
map.set('US', 'United States of America');
map.set('FR', 'France');

// Prints nothing and throws no error (Maps are not enumerable objects—use for...of instead)
for (const key in map) {
    console.log(key);
}