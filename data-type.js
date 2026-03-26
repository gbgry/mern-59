// loosely coupled - dynamically typed programming language
/**
 * Primitive Data types
 * a. String / Text
 *    "",  '', ``
 * b. Numbers
 *    integer, float, bigint
 *    123, 1.23, 1e23
 * c. Boolean
 *    true, false
 * d. Null
 *    null,
 * e. Symbol
 *    Object keys
 *
 * Derived Data types
 * f. Array
 *    [],  Array()
 * g. Object / JSON
 *     {}, instance of a class
 * h. Function
 *      function() {}, or () => {}
 * i. Undefined
 *    undefined
 */
// String
let a = "String";
let b = 'String new line';

let c = `String`; // template literal

let emailMsg = `Hello sir/maam,
  continuous
`;

console.log(typeof a);      // string
console.log(typeof b);
console.log(typeof c);


// Hello sir/maam,
//  continous
// number
let d = 123; // interger
let e = 1.23; // float
let f = 1e23; // bigint
let g = Infinity; // number
let h = NaN; // number, Not a Number

// 1 + 'a10'  => 1a10

console.log(typeof d); // number
console.log(typeof e); // number
console.log(typeof f); // number
console.log(typeof g); // number

// Date => format, conversion, opertion +   number + undefined => NaN  number + string => operated
// Boolean , flag, switch
let i = true;
let j = false;
console.log(typeof i);
console.log(typeof j);

// null
let k = null; // empty ~ false, 0, "", undefined
console.log(typeof k); // Object

// undefined
let l; // declared only
let m = undefined;
console.log(typeof l); // undefined

// Array
let n = []; // []         // standarad
let o = new Array(); // class constructor

console.log(typeof n); // object
console.log(Array.isArray(n)); // boolean => true => Array or false => not an array

// Object
let p = {}; // default object of Object class from Js

// date
let date = new Date();
let error = new Error();
// let exception = new exception()
// let str = new String()

// Function
let q = function () {};
// q data type Function
let r = () => {};
// r data type Function
console.log(typeof q);
console.log(typeof r);


// symbol 
let user = {
  key: "Value",
  key: "Value2"     // replaces the value for this key if already declared
}

console.log(user)     // {key: "Value2"}

let symb1 = Symbol('id');   // always creates a unique reference
let symb2 = Symbol('id');   // always creates a unique reference

console.log(symb1 === symb2)      // false 

// object[property] = "value";

user[symb1] = "value1"
user[symb2] = "value2"

// user => 
console.log(user)   // {[symb1]: "Value1"}


// Declaration 
// Your information to be set using object 
  // name, email, address, phone, a small detail as a bio 

let me = {
  name: "Sandesh Bhattarai",
  email: "sandesh@broadwayinfosys.com",
  address: "Kathmandu, Nepal",
  phone: 9802111635,
  bio: "I am a fullstack trainer as well as Program & Innovation Director"
}

console.log(me)

// Do list all the operators available in js 