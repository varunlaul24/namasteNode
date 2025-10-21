let a = 10;
let b = 5;
console.log(a+b);

// modules protects variable and functions from leaking

/* ❌
require("./S1_4A.js");
differenceofNumbers(a, b);
*/

// ✅
differnceOfNumbers = require("./S1_4_A.js"); 
differnceOfNumbers(a, b);

obj = require("./S1_4_B.js");
// { x, multiply } = require("./S1_4B"); Preffered
obj.multiply(a,b);
console.log(obj.x);
console.log(obj);

// no var, let or const -> no problem!
z = "Hello World"; // will execute without throwing any error -> non strict mode

console.log("Calculation Module")
const { calculateSum, calculateMultiplication, data } = require("./S1_4Module");
// const { calculateSum, calculateMultiplication, data } = require("./S1_4Module/index.js");
calculateSum(a, b);
calculateMultiplication(a, b);
console.log(data);

// Imports the 'util' module from Node.js, which provides utility functions for debugging and other purposes.
const util = require("node:util");
