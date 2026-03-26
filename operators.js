/**
 * a. Arithematic Operators / Mathematical operators
 *    =, -, *, /, %
 *  1. Increment or Decrement
 *    ++, --
 * b. Assignment Operators
 *    =, +=, -=, *=, /=, %=
 * c. Comparision Operators
 *    <, >, <=, >=, ==, !=, ===, !==
 * d. String/Concatination
 *    +
 * e. Logical Operators
 *    &&, ||, !
 * f. Ternary/Conditional Operators (VVI)
 *    (exp) ? true : false
 *
 *   1. Nullish Colleaching
 *    (value) ?? defaultValue
 * g. Template Literal
 *    `${jsvalue}`
 * h. Spread and Rest
 *    ...
 * i. Destructure
 *      with array or object
 */

let a = 10;
let b = 20;

let c = a + b;
let d = a - b;
let e = a * b;
let f = a / b;
let g = a % b;

console.log(c); // 30
console.log(d); // -10
console.log(e); // 200
console.log(f); // 0.5
console.log(g); // 10

// a = 10
a = a + 1;
// a = 10 + 1
console.log(a); //  output: 11
// a = 11
++a; // a = a + 1
// a = 12
a++; // a = a + 1
// a = 13
console.log(a); // output: 13

console.log(a++); // Output: 13
console.log(++a); // Output: 15

//
a = 10;
a = a + 1;
a++;
++a;
a += 1;

// string concatination
let name = "Sandesh";
const lastName = "Bhattarai";

console.log(name + lastName);

// coercion

// a = 
a = 10
b = '10'

console.log(a < b);         // false
console.log(a > b);         // false
console.log(a <= b);        // true
console.log(a >= b);        // true

console.log(a == b);        // true, checks only value
console.log(a === b);       // false, checks both value and datatype as well

console.log(a != b);        // false
console.log(a !== b);       // true

// false, null, 0, '', undefined, any variables with these values


// a number => 10
// b string => '10'

console.log(a + b)      // 1010
console.log(a - b)      // 0
console.log(a * b)      // 100
console.log(a / b)      // 1
console.log(a % b)      // 0

console.log(10 == '10')   // true 
console.log(null == undefined)    // true 
console.log(1 == true)    // true 


let i = 1.3;
let j = 1.1; 

console.log(i + j)


// logical operator 
// (true && true && true ) => true 
// (true && false && true) => false

// (false || false || false) => false
// (false || true || false) => true 


console.log(10 == "10" && null == undefined); // (true && true) => true
console.log(10 == "10" && null === undefined); // (true && true) => true
console.log(10 == "10" || null === undefined); // (true && true) => true
console.log(10 === "10" || null === undefined);      // (true && true) => true 

// !true => false , !false => true


// Conditional or ternary
// condition/expression ? true : false
const age = 20; 
let canVote = (age >= 18) ? "Yes" : "No"

console.log(canVote)      // yes

// nullish coalescing
let username = null; 
let defaultUsername = username ?? "Guest"


let x = 0 || 100      // x => 100    || => treats 0 as falsy 
let y = 0 ?? 100      // y => 0       ?? => only retuns 100 if left value is null/undefined

console.log(defaultUsername)    // Guest


// Template literals 

let user = "Sandesh"
let count = 10;

let emailtemplate = `
Dear ${user},
You have ${count} notification in your application. 
`

console.log(emailtemplate)

// Destructure 
const userInfo = ["Sandesh Bhattarai", "sandesh@broadwayinfosys.com", 9876543210]

// const userName = userInfo[0]
// const emailAddr = userInfo[1]
// const phone = userInfo[2];

// array destructure
// const [userName, emailAddr, phone] = userInfo;

let userObj = {
  fullName: "Sandesh Bhattarai",
  email: "sandesh@broadwayinfosys.com",
  phone: 9876543210,
  address: "Kathmandu",
}

// let fullName = userObj.fullName
// let email = userObj.email;

// let {fullName, email} = userObj


// deep copy sallow copy 
// let userObjNew = userObj      // ref 
let userObjNew = {...userObj}      // ref 

userObjNew.fullName = "Another Name"  

console.log(userObj)      // {fullName: "Sandesh Bhattarai"}


// let today = new Date()      // date object
// let tomorrow = today + new Date


let {phone, address, ...remaining} = userObj

// <Component props1 props2 props3 .... />
// ({props1, props2, ...props})

// bitwise 
// and, or
console.log(4 & 5)      // 4
console.log(4 | 5)    // 5
// and 
// 4 & 5
// 0100 & 
// 0101
// 0100 => 4

// 0100 |
// 0101
// 0101 => 5