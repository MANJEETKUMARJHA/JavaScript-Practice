// for in loop 
// or...in is used to loop over the enumerable properties (keys) of an Object.
// Key difference from for...of:
// - for...of gives you the VALUE directly.
// - for...in gives you the KEY (or index), and you use obj[key] to get the value.

// ---- Syntax ----
// for (const key in object) {
//     // code to execute using key and object[key]
// }
// basically we use for in loop on object and in array for of loop this is mainly use 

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

// this Prints nothing and throws no error bueause this is map is not iritebale  (Maps are not enumerable objects—use for...of instead)
// 
for (const key in map) {
    console.log(key);
}


















// this is on file_five.js
// for now this notes prefred to gemini so it is temp

// ==========================================
// THE .forEach() LOOP (High-Order Array Method)
// ==========================================

// .forEach() is a built-in array method that takes a "callback function"
// (a function without a name) and runs it once for every element in the array.

const coding = ["js", "ruby", "java", "python", "cpp"];

// --- 1. Using a normal callback function ---
// coding.forEach(function (val) { ... })

// --- 2. Using an arrow function ---
// coding.forEach((item) => { ... })

// --- 3. Passing a separate function reference ---
// function printMe(item) { console.log(item); }
// coding.forEach(printMe);

// --- 4. Accessing item, index, and the full array ---
// coding.forEach((item, index, arr) => { ... })

// --- 5. Looping over an Array of Objects [{}, {}, {}] ---
const myCoding = [
    { languageName: "javascript", fileExtension: "js" },
    { languageName: "java", fileExtension: "java" },
    { languageName: "python", fileExtension: "py" }
];

// course will be continue form towmorrow

// ==========================================
// THE .filter() METHOD (High-Order Array Method)
// ==========================================

// Why not .forEach()?
// .forEach() NEVER returns a value (it always returns undefined).


const coding1 = ["js", "ruby", "java", "python", "cpp"];

const values = coding1.forEach((item) => {
    return item;
});
console.log(values); // Output: undefined

// .filter() loops through an array, tests each item against a condition,
// and RETURNS a new array containing only the items where the condition is true.

// ---- Syntax ----
// const newArray = array.filter((item) => condition);

// --- 1. Basic Filtering (Implicit Return) ---
const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// No curly braces {} means the condition is returned automatically
const newNums = myNums.filter((num) => num > 4);
console.log(newNums); // Output: [ 5, 6, 7, 8, 9, 10 ]


// --- 2. IMPORTANT RULE: Curly Braces {} Require Explicit 'return' ---
// If you open a scope with { }, you MUST write the 'return' keyword.   


const scopedNums = myNums.filter((num) => {
    // num > 4;        // Returns [] (empty array) because nothing was returned
    return num > 4;    //  Returns [ 5, 6, 7, 8, 9, 10 ]
});


// --- 3. Doing the Same Thing with .forEach() (More Work) ---
const manualNums = [];
myNums.forEach((num) => {
    if (num > 4) {
        manualNums.push(num);
    }
});
console.log(manualNums); // Output: [ 5, 6, 7, 8, 9, 10 ]


//// --- 4. Real-World Example: Filtering an Array of Objects [{}, {}, {}] ---

const books = [
    {title: "Book One", genre: "Fiction", publish: 1981, edition: 2004},
    { title: "Book Two", genre: "Non-Fiction", publish: 1992, edition: 2008 },
    { title: "Book Three", genre: "History", publish: 1999, edition: 2007 },
    { title: "Book Four", genre: "Non-Fiction", publish: 1989, edition: 2010 },
    { title: "Book Five", genre: "Science", publish: 2009, edition: 2014 },
    { title: "Book Six", genre: "History", publish: 1987, edition: 1996 }

];

// Filter by single condition
let userBooks = books.filter((bk) => bk.genre === "History");

// Filter by multiple conditions using && (AND)
userBooks = books.filter((bk) => {
    return bk.publish >= 1995 && bk.genre === "History";
});

console.log(userBooks);



// this is second part notts help with gimini 
// ==========================================
// THE .map() METHOD & METHOD CHAINING
// ==========================================

// .map() is a High-Order Array Method that runs a callback function on EVERY
// item in an array, transforms it, and RETURNS a new array of the same length.
// Note: It does NOT change (mutate) the original array.


// ---- Syntax ----
// const newArray = array.map((item) => transformedItem);

// --- 1. Basic Mapping (Implicit Return) ---
const myNums1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(myNums1);

// No curly braces {} means the new value is returned automatically
const addedTen = myNums.map((num) => num + 10);

console.log(addedTen); // Output: [ 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 ]


// --- 2. IMPORTANT RULE: Curly Braces {} Required Explicit 'return' ---
// If you open a scope with { }, you must write the return keyword.


const scopedNums1 = myNums.map((num) => {
    // num + 10;        // ❌ Returns [ undefined, undefined, ... ] (10 undefineds!)
    return num + 10;    // ✅ Returns [ 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 ]
});