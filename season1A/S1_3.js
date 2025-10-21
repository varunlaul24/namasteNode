var name = "Namaste NodeJS";
var a = 10;
var b = 20;

console.log(name);
console.log(a+b);

// one of the superpowers provided by Nodejs (Not provided by V8 Engine) -> global object (or window or this or self or frames in browsers)
console.log(global);

console.log(this); // Empty object

console.log(globalThis); // standard made by community, refers to global object and available in every js runtime either browser or nodejs