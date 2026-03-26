// vimeo

// time, io operations, file systems, db query, api(http requests)
// if a function or variable or constant holds or returns an object of Promise class 
// if a funciton is declared as async then the return is a Promise


// 3 stage 
  // Pending 
      // fulfill, reject (Resolve or Reject)
  // Settlement
    // 
// const validation = () => {
//   const prom = new Promise((res, rej) => {
//     // code execture pending state 
//     let status = false;    // logical update 
//     if(status) {
//       res({username: "admin", password: "admin"})
//     } else {
//       rej("Exception: validation faled")
//     }
//   })
//   return prom
// }


// // let result = validation()
// // promise handle 
// // result
// let loading = true;
// validation()
// .then((result) => {
//   // console.log(result.username)     // Promise {"Validation Success"} error
//   console.log("Db Qury");
//   // response build
  
//   // loading = false
// })
// .catch((exception) => {
//   console.log(exception)
//   // loading = false
// })
// .finally(() => {
//   console.log("I am always executes")
// })


// v8 js 

// Callstack                                          // libUV
  //                            // validation()=> Promise (execution -> reject)
  // (exception) => {
  //   console.log(exception)
  // }

// const validation = () => {
//   return new Promise((res, rej) => {
//     // business logic
//     // res(), rej()
//   })
// }

const validation = async(status) => {     // return type => Promise 
  // business
  // validation libraray 
  if(status) {
    return {username: "admin", password: "admin"}   // resolve
  } else {
    throw "Validation Failed"       // reject
  }
}


const dbQuery = async (credentials) => {
  if(credentials.username === 'admin' && credentials.password === 'admin') {    // db query 
    // library
    return {token: "asdfasdfasdfasdfasdfasdf"}
  } else {
    throw "Error: db query failed"
  }
}

const resBuilder = async (token) => {
  if(token) {
    return {
      ...token,
      user: { id: 1, name: "asdfafd", email: "asdfasdf", username: "admin" },
    };
  } else {
    throw "Login failed"
  }
};

// const login = async () => {
//   try {
//     // nesting of Promises
//     // validation(true)
//     // .then((validData) => {

//     //   dbQuery(validData)
//     //     .then((token) => {

//     //       resBuilder(token)
//     //         .then((result) => {
//     //           console.log(result)
//     //         })
//     //         .catch((exception) => {
//     //           console.log(exception)
//     //         })
//     //     })
//     //     .catch((exception) => {
//     //       console.log(exception)
//     //     })
//     // })
//     // .catch((exception) => {
//     //   //
//     //   console.log(exception)
//     // })


//     // Promise chaining

//     // validation(true)
//     //   .then((validData) => {
//     //     return dbQuery(validData)      // Promise 
//     //   })
//     //   .then((token) => {
//     //     return resBuilder(token)
//     //   })
//     //   .then((result) => {
//     //     console.log(result)
//     //   })
//     //   .catch((exception) => {
//     //     console.log()
//     //   })

//     // let validData = await validation(false); // throw

//     let validData = await validation(true);
//     let token = await dbQuery(false)        // throw
//     let result = await resBuilder(token)
//     console.log(result)

//   } catch(exception) {
//     console.log(exception)
//   }
// }

// login()



(async () => {
  try {
    let validData = await validation(true);
    let token = await dbQuery(false); // throw
    let result = await resBuilder(token);
    console.log(result);
  } catch (exception) {
    console.log(exception);
  }
})()