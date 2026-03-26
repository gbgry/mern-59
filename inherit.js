class UserInfo {
  // dynamic properties
  name = 'User Name'; 
  email;

  // static properties
  static role = "user";
  static getRole() {
    // this => scope -> class 
    // console.log(this)
    console.log("UserName: ", this.name)
    return this.name
  }
  
  getDashboard(){
    // this -> object scope
    return "I am from user"
    // return calcualte
  }
}
// const userObj1 = new User()
console.log(UserInfo.getRole())
// console.log(userObj1.role)
console.log(UserInfo.role);    // user

// Math.random()

// const date = new Date()
// date.getFullYear()

// const userObj1 = new User();
// userObj1.name = "Sandesh"

// class Staff extends User {

// }

// const staff = new Staff()   
// staff.getDashboard()


class Admin extends UserInfo {
  constructor() {
    super();
  }

  getName = () => {
    // this.name = 123
    return this.name; // User Name
  };
  // Method overriding
  getDashboard() {
    // parent retun
    console.log(super.getDashboard()); // I am from User
    return "I am from Admin";
  }
}

const userObj = new UserInfo();      // user 
console.log(userObj.getDashboard())


const adminObj = new Admin()    // admin+user
console.log(adminObj.getDashboard()) // I am from Admin
console.log(adminObj.getName()) // User Name
// userObj.getDashboard()      // error 