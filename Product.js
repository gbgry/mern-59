// Develop a class called Product to receive name, category, brand, price, and discountInPercent from 
// constructor. 
// Using methods inside class, populate two private properties: #discountAmount, and #afterDiscountPrice
// Print using a public function all the information of the product using the following format: 
// Product Name: ........
// Product Category: .......
// Product Brand: ........
// Price: Npr. ......
// Discount(%): ....%
// Discount Amount: Npr. ......
// Price after Discount: Npr. .......

// inherting properties
// A => B => C => D => E 

class A{
  // data, methods
}
class B extends A{
  // data, methods
}
class C extends B{
   // A class Public properties and B class publics 
}

const cObj = new C()

// access 
// A <= B <= C <= D <= E

class Product {
  name;
  category;
  brand;
  price;
  discountInPercent;
  #discountAmount;
  #afterDiscount;

  // arrow 
  // async -> promise based
  // return do not use 
  constructor(_name, _cat, _brand, _price, _dis) {
    this.name = _name;
    this.category = _cat;
    this.brand = _brand;
    this.price = _price;
    this.discountInPercent = _dis;
    //
    this.#getDiscountAmount();
    this.#getAfterDiscount();
    // class initiate -> this
    // return this
  }

  #getDiscountAmount() {
    this.#discountAmount = (this.price * this.discountInPercent) / 100;

    // return (this.price * this.discountInPercent) / 100;
  }

  #getAfterDiscount() {
    this.#afterDiscount = this.price - this.#discountAmount;
    // return this.price - this.#discountAmount;
    // return this.price - this.#getDiscountAmount();
  }

  getProductInfo() {
    // this.#getDiscountAmount();
    // this.#getAfterDiscount();

    console.log("Product name: ", this.name);
    console.log("Product Category: ", this.category);
    console.log("Product Brand: ", this.brand);
    console.log("Product Price: Npr. ", this.price);
    console.log("Discount(%): ", this.discountInPercent, "%");

    console.log("Discount Amount: Npr. ", this.#discountAmount);
    console.log("Price After Discount: Npr.", this.#afterDiscount);
    // console.log("Discount Amount: Npr. ", this.#getDiscountAmount());
    // console.log("Price After Discount: Npr.", this.#getAfterDiscount());
  }

}


class User {
  // property 
}

// child, derived
class Order extends Product {
  user;
  quantity;

  // constructor overriding
  constructor(name, cat, brand, price, dis) {
    console.log("I am in Order Class");
    super(name, cat, brand, price, dis); /// super Constructor
    // this.user = user;     // dependency injection
    this.user = new User()
    // this.user = "Sandesh";
    //  this
  }
  
  // method overriding 
  getProductInfo() {
    
  }
}



// const productObj = new Product("name", "category", "Brand", 1000, 10);
// const userObj = new User()
const orderObj = new Order("name", "category", "Brand", 1000, 10);
// orderObj.getProductInfo()     //
console.log(orderObj)




