console.log("4B");

var x = "4B obj.x"
function multiply(a, b) {
    console.log(a*b);
}

module.exports = {
    x: x,
    multiply: multiply,
};

/* 
OR
module.exports = {x, multiply};
OR
module.exports.x = x;
module.exports.multiply = multiply
*/