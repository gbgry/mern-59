class Database {
  // server connect
  #connection; 
  constructor() {
    // db Connect
    this.#connection = {}
  }

  createData() {
    // query
    //  db insert 
  }
}

class User extends Database {
  createData() {
    // user Create => use logic 
    // validation 
    // super.createData(); // calls the parent createData() function
    // this.createData1(); // calls the parent createData() function
    super.createData();      // infinite loop
    // email notify
  }
}

const userObj = new User()
userObj.createData()

const dbObj = new Database()
dbObj.createData()      // user data, blog data 


// FE 
// form Data receiver -=> Api 

// CRUD (Create, update, read, delete)
// post(), get(), put/pathc(), delete()

class APIService {
  postRequest(url) {
    // api post()
  }

  updateRequest() {
    // update api()
  }

  readRequest() {
    // data read
  }

  deleteRequest() {
    // delete api
  }
}

// login functionlality 
// api/login 
const apiSvc = new APIService()
// login 
apiSvc.postRequest('/api/login')