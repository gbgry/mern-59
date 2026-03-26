// Function
  // function name => alphanumeric, camelCase, never starts with number, can have _, always use relevant name 
  // Function name sould be unique
  // parameters/arguments (optional)
  // definition/ body 
      // optional = return 
  // function has to be called in order to execute 


  // A function can take anything as input, a function can return anything as output

addTwoNumbers(20, 30) // hoisting
function addTwoNumbers(a, b) {      // (a, b) => parameters
  // body                           // functional scope
  return a + b                      // return 
}


addTwoNumbers(10, 20)     // 10,20 => arguments

function abc(a, b) {
  //body
  return a + b;
}


abc(10,20)

console.log(name)     // undefined
var name = "";

// Arrow functions 
// addTwoNumbers1(10,20)      // Error
const addTwoNumbers1 = (a, b) => {
  return a + b
}


const userObj =  {
  name: "",
  setName() {

  },
  getName: () => {
    
  }
}



// Create a function to generate a random integer number upto 0-n
const randomnumbTillN = (n) => {
  let random = Math.random() * n
  return Math.round(random)
}
// Create a function to generate a random alphanumeric string of n length 
let str = "sandesh"
console.log(str[0])     // s
console.log(str[1])     // a
console.log(str[2])     // n
// Crdate a js function to uppercase the first letter of a sentence 
  // input: hello there, How are you?
  // output: Hello There, How Are You?
let sentence = "this is my statement";
sentence.charAt(0)    // "t"
sentence.replace("s", "S")      // 
// array 
let stringArr  = sentence.split(" ") //["this", "is", "my", "statement"]
// str.toUpperCase()

// 100000 => Npr. 1,00,000
let modulus = "";

// 0- 1000
// Math.random()   // 0-1




// blog website 
// ISO 
const numbPad = (numb) => {
  if(numb < 10) {
    numb = `0${numb}`
  }
  return numb
}

const dateConverter = (date, format='YYYY-MM-DD') => {
  // date type convert 
  const dateFormatted = new Date(date);
  const year = dateFormatted.getFullYear()      // 2026
  const month = numbPad(dateFormatted.getMonth() + 1);        // 0-11
  const day = numbPad(dateFormatted.getDate());           // 1-31
  
  if(format === 'DD-MM-YYYY') {
    return `${day}-${month}-${year}`;
  } else if(format === 'MM-DD-YYYY') {
    return `${month}-${day}-${year}`;
  } else {
    return `${year}-${month}-${day}`;
  }
}
// YYYY-MM-DD
// DD-MM-YYYY
// MM-DD-YYYY

const dateFormat = dateConverter("2024-01-01T00:00:00Z")      // UTC+5:45
console.log(dateFormat)   // 2024-01-01






let name = "sandesh bhattarai"
// name.toUpperCase()
// console.log(name[0])    // s

// builtin -> js default
// custom 

// recursive, generator, clouser, callback, async-await 
// class based => DSA 
// Typescript
// FE React


function sum(a, b) {
  let c = a + b
  // not return 
  console.log("I am in sum")
}
let x = 10;
sum(x, 20);

console.log(c)      // undefined 


// 
const createdAt = "2026-03-17T11:15:00Z"
// 10m ago  // humanized time 