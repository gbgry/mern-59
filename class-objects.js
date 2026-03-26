// public(default), private(#), protected(no-scope)

// Data or Data Structure or Process 
// data/properties/attributes
// methods/functions
class User {
  name; 
  #email;     // private property
  address;
  phone;

  // reserved function
  constructor(name, email, address, phone) {     // cannot be an async function 
    // params are functional variables
    // cannot use arrow function for this 
    // no need to return
    // auto called when we make an object
    this.name = name
    this.#email = email; 
    this.address = address;
    this.phone = phone
    console.log("I am a constructor")
    // return this
  }

  canAccessDashboard() {
    // general
    this.#verifyEmail()
  }  

  getEmail() {
    return this.#email
  }

  #verifyEmail = () => {
    // variable
  }
}

const userObj = new User("Sandesh", "sandesh@broadwayinfosys.com","Kathmandu", "+977 9765432190")
// console.log(userObj.getEmail())

console.log(userObj.getEmail())