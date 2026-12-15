// var - can be re-declared, re-assigned, function scoped
var a = 10;
var a = 20; // allowed
console.log("var:", a);

// let - cannot be re-declared in same scope, can be re-assigned, block scoped
let b = 10;
b = 20; // allowed
// let b = 30; // NOT allowed - error
console.log("let:", b);

// const - cannot be re-declared, cannot be re-assigned, block scoped
const c = 10;
// c = 20; // NOT allowed - error
console.log("const:", c);

// Block Scope Test
if (true) {
  var x = 100;
  let y = 200;
  const z = 300;
}
console.log("var outside block:", x); // works
// console.log(y); // error - let is block scoped
// console.log(z); // error - const is block scoped