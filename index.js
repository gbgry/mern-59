// output
console.log("Hello world");

// Single line comment
/**
 * Variables & Constants
 * variable
 *  -> let, var
 * - naming convention
 *  -> Always have to be an alpha numeric names
 *  -> Always start with alphabet
 *  -> Use _ (Underscore) as a separater if needed
 *  -> Always use relevant names
 */
let fullName = "Sandesh Bhattarai"; // CamelCase -> variable name, function name
let full_name = "Sandesh Bhattarai"; // Snake_case  -> db field names (sql)
let fullname = `Sandesh Bhattarai`;   // ...
let FullName = "Sandesh Bhattarai";   // PascalCase -> File names, Class Name 

// data-type      // kebab-case => file or folder


let fuLlNaMe = "";      // chat Case
let FULLNAME = "";      // upper => constants  
let FULL_NAME = "";      // upper // SCREAMING_SNAKE_CASE
let fullNAME = "";

console.log(fullName);
console.log(full_name);
console.log(fullname);
console.log(fullname);

fullName = "Bhattarai Sandesh";

// limitation of let 
// let fullName = ""      // error 
// By default every variable has a global scope 
// global, block, functional,

let a = 10;     // global
console.log(a)      // 10
// block scope 
{
  let a = 20    // allowed     let => block, var => global
  console.log(a)      // 20
}   // end of the block, a => block destory
console.log(a)        // let => 10, var => 20


const ROLE = "admin"    // not allowed to change

// const ROLE = ""        // error 
// ROLE = ""        // not allowed 

console.log(ROLE)

// Hoisting
console.log(name)     // output: undefined, 
var name = "Sandesh";

// ERROR
// console.log(name)
// let name = "Sandesh"

// console.log(email)      // output: error
let email = "sandesh@broadwayinfosys.com";