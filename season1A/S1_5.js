/*
Question - How are variables and functions private in different modules
Answer - Immediately Invoked Function Expression (IIFE)

function (module, require) {
} ()

- immediately invokes the code
- keeps the var and functions safe
*/

/*
Question - How do you get the access to module.exports
Answer - Node.JS wraps all the code inside IIFE and passes module and require as parameters.
*/