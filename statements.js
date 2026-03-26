// if-else
// Decision making statements
const age = 20;

// const canVote = (age >= 18) ? "Yes" : "No";

let canVote = "No";
if(age >= 18) {
  // if body 
  canVote = "Yes"
} 
// else {
//   canVote = "No"
// }

console.log(canVote)      // Yes

canVote = "Yes"
if(age < 18) {
  canVote = "No"
}
console.log(canVote)


let percentage = 78;

// 80 => Dis, 60-80 => First, 
if(percentage >= 80) {
  console.log("Distinction")
} else {
  // 
  if(percentage >= 60) {
    console.log("First")
  } else {
    // nesting if-else
  }
}

percentage = 43;

// else if 
if(percentage >= 80) {
  console.log("Distinction")
} else if(percentage >= 60) {
  console.log("First")
} else if(percentage >= 45) {
  console.log("Second")
} else if(percentage >= 32) {
  console.log("Third")
} 
// else {
//   console.log("Sorry! You are failed")
// }

let productInfo = {
  name: "Product Name",
  price: 10000,
  discount: 10
}

// truthy 
// falsy value 
  // false, null, 0, '', undefined, NaN, or any variable with these values

// if(productInfo.discount > 0) {
if(productInfo.discount) {
  productInfo['afterDiscount'] = productInfo.price - productInfo.price * productInfo.discount / 100
} else {
  productInfo['afterDiscount'] = productInfo.price;
}

console.log(productInfo)      // {... afterDiscount: 9000}



// electicity bill amount 
let unitsConsumed = 400
// Upto 20 units the amount is Npr. 80
// for next 20 units, rate is Npr. 5/unit
// for next 30 units, rate is Npr. 7.5/unit
// for next 50 units, rate is Npr. 12/unit
// for next 100 units, rate is Npr. 20/units
// for next 100 units, rate is Npr. 30/units
// above these, rate is Npr. 45/units

let totalAmountToPay = "";
/// units consumed = 10 => bill => 80
/// units consumed = 20 => bill => 80
/// units consumed = 21 => bill => 85
// units consumed = 41 => bill => 80 + (20*5) + (1 * 7.5) -> 187.5

// (80 + (20 * 5) + (30 * 7.5) + (50 * 12) + (100 * 20) + (100 * 30) + (80 * 45))

// 80
// (80 + (1 * 5))
// (80 + (20 * 5) + (1 * 7.5))

if(unitsConsumed <= 20) {
  totalAmountToPay = 80
} else if(unitsConsumed <= 40) {
  totalAmountToPay = 80 + (unitsConsumed - 20) * 5
} else if(unitsConsumed <= 70) {
  totalAmountToPay = 80 + (20 *5) + (unitsConsumed - 40) * 7.5
} else if(unitsConsumed <= 120) {
  totalAmountToPay = 80 + 100 + 30 *7.5 + (unitsConsumed-70) * 12
} else if(unitsConsumed <= 220) {
  totalAmountToPay = 80 + 100 + 30 * 7.5 + 50 * 12 + (unitsConsumed-120) * 20
} else if(unitsConsumed <= 320) {
  totalAmountToPay = 80 + 100 + 30 * 7.5 + 50 * 12 + 100 * 20 + (unitsConsumed-220) * 30
} else {
  totalAmountToPay = 80 + 100 + 30 * 7.5 + 50 * 12 + 100 * 20 + 100 * 30 + (unitsConsumed-320) * 45
}

console.log(totalAmountToPay)


// Tax 
let annualSalary = 5000000
// tax bracket 
// Annual salary upto 600000 => 1% tx
// for next 200000 => 10% 
// for next 300000 => 20%
// for next 900000 => 30%
// next 300000 => 36%
// Remaining above => 39%

let annualTax = 0;


let day = "Wednesday"

if(day === 'Friday') {
  console.log("Weekend")
} else if (day === "Saturday" || day === 'Sunday') {
  console.log("Holiday")
} else {
  console.log("Weekday")
}


// 
switch (day) {
  case "Friday":
    // body of case
    console.log("Weekend");
    break; // end case
  // case "Saturday":
  //   console.log("Holiday");
  //   break;
  case "Saturday":
  case "Sunday":
    console.log("Holiday");
    break;
  default: // optional
    console.log("Weekday");
    break; // optional
}

// loops 


let courseDetail = {
  aiIntegrated: true
}

if(courseDetail.aiIntegrated) {
  // badge AI Integrated
} 


// loop 
// do-while, while, for, for-of, for-in, 
// array loop -> .map(), .forEach(), .filter(), .reduce()