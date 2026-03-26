// cb ~ func2 => callback
const func1 = (cb) => {
  // logic
  // cb()      // func2
  cb();
  console.log(cb); // "test"
};

const func2 = () => {
  // body
  console.log("I am inside fun2");
};

const func3 = (cb) => {
  // logic
  cb();
};

// func1("test");    // test   // error
// func1(123);       // 123      // error
func1(func2); // function   // I am inside fun2

func3(func2);

// I am inside fun2
// [Function func2]
// I am inside fun2

// package
function printMyName() {
  console.log("Sandesh Bhattarai");
}

setTimeout(printMyName, 1000);

setTimeout(printMyName, 2000);

setTimeout(printMyName, 1000);

// anonymous
setTimeout(() => {
  // code exectue after 3sec
  console.log("I am after 3 sec");
}, 3000);

console.log("I am last line"); // 2 sec wait

// loop use
let userList = [
  {
    id: 1,
    name: "User One",
    email: "one@user.com",
    address: "Kathmandu",
    phone: 9876543210,
  },
  {
    id: 2,
    name: "User Two",
    email: "two@user.com",
    address: "Lalitpur",
    phone: 9870987098,
  },
  {
    id: 3,
    name: "User Three",
    email: "three@user.com",
    address: "Bhaktapur",
    phone: 9876509876,
  },
];

/**
 * 



*
*    *
*    *    *
*    *    *    *
*    *    *    *    *


prinf("*\n")
prinf("*    *\n")
prinf("*    *    *\n")
prinf("*    *    *    *\n")
prinf("*    *    *    *    *\n")

 */

// functional
// const forEachLoop = (value, index) => {
//   console.log(value, index)
// };
// userList.forEach(forEachLoop)

// ID: 1
// Name: User One
// Email: one@user.com
// Address: Kathmandu
// Phone: 9876543210
// ****************************
userList.forEach((row, i) => {
  console.log(row, i);
  console.log("****************************");
  //
  // return row
  // no return from forEach
});

// console.log(result)     // undefined

let numbs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let even = [2,4,6,8,10]
// let double = [2,4,6,8,10,12,14,16,18,20]

let double = numbs.map((n) => {
  //
  return n * 2;
  // default return undefined
});

console.log(double); // undefined

// code
// let even = [];
// numbs.forEach((n) => {
//   if(n % 2 === 0){
//     even.push(n)
//   }
// })

// let even = numbs.filter((n) => {
//   if(n % 2 === 0) {
//     return true
//   } else {
//     return false
//   }
// })

// let even = numbs.filter((n) => {
//   return (n % 2 === 0)     // true or false
// });

let even = numbs.filter((n) => n % 2 === 0);

console.log(even); // [2,4,6,8,10]

// <input type="text" name="fullname" onChange={() => {}}/>

// <a onClick={() => { // popup modal open   }} />

// // middleware

// const accessCheck = () => {
//   // middleware
//   // clouser
  
//   return () => {};
// };

// router.get(accessCheck());



const callback = (cb)=> {
  console.log("I am here")
  cb()
}

callback(() => {});
// callback(() => {});


// IIFE (Immediately Invokable function expression)
// () => {}
// function(){}

(() => {
  // IIFE function 
  // Singleton pattern
  console.log("I am only execute once")
})()

// 3 stages 
  // Pending, resolve-reject, settlement
  // 2 state 
    // Resolve-Reject

// Async (Promise)
  // Promise Class 
  // async-await 
// setTimeout
  // timer 
  // db operations 
  // http request
  // file systems 
  // complex logical implements