# Client-server Architecture 
  - Server => Respond to the request 
  - Client => Create a request

  - Client <---> Internet/Network <----> Server 
  - Browser/mobile applications/FE      - Express


# SOLID Principle of Programming 
  ## Single Responsibility
    - A function should have only one logic
  ## Open-close 
    - A function should be open to expansion but close to modificaiton
  ## Liskov Substitution
    - A feature/module/service/function should be easily replacable by another, whithout disturbing/crashing the service
  ## Interface-Segreggation
    - Breakdown codes into smaller chunks as much as possible , use strict typing for this 
  ## Dependency-Inversion
    - Services should be loaded in the code block using dependency inversion

# Git 
  - Developer - coding, colloboration, issue tracking, conflict management, 
  - DevOps - Server Admin, Deployment, automation
  - Project Managers - Project Manage/Product Manage

## Version Controlling Tool 
  - Branch 
  - Commits 
  - Tags

### Dev env
Main/master branch
* ---------------------
* ---------------------v1.0.0(tag)---------v1.0.1


main/master
* ----*------------------------------
  dev * -----------------------------
      --- PR (pull request)Open --- feedback
      dev * -------------------------*----------

### Online Repo(github)
Main/master branch
* ---------------------
* ---------------------v1.0.0(tag)
* ---------------------v1.0.0(tag)---------v1.0.1
* ---------------------v1.0.0(tag)---------v1.0.1------------v2.0.0 (latest)
* ---------------------v1.0.0(tag)---------v1.0.1 (latest)
* ---------------------v1.0.0(tag)---------v1.0.1------------v2.0.0 -----------v2.0.1 (latest)

main(server/default)
* -----------------------------------
  dev * -----------------------------*----------
    --- PR (pull request)Open ---
* -----------------------------------PR---*----------

### Git commands 
* To commit 
  1. Add the changes 
    - `git add .`
  2. Commit the changes 
    - `git commit -m "Your message here"`
* To push codes 
  - `git push origin <yourbranchName>[:<remoteBranchName>]`
* To pull codes from remote 
  - `git pull origin <remoteBranchName>`
* To view the changes on the git(repo local)
  - `git status`
* To switch to a new branch(create)
  - `git checkout -b <branchName>`
* To switch to an existing branch
  - `git checkout <branchName>`
* To delete a branch(local)
  - `git branch -D <localBranchName>`
* To list all branches
  - `git branch`
* Create a new tag(annotation)
  - `git tag -a <tagname> -m "<Tag commit message>"`
* To push a tag to remote
  - `git push origin <tagname>`    
* Pull the tag in current branch
  - `git pull origin <tagName>`
**Sometimes when we pull the changes from GIT, A conflict might arise. -> Manually resolve the conflict. -> Commit your changes after conflict resolution -> then only the pull gets merged.**



## Functions 
- A function can take anything as an input or a function can return anything as an output
```js 
  // a. General function 
    // can be hoisted
  function functionName(param1, param2, ....) {
    // body
    return "";
  }
  const result = functionName(arg1, arg2, ....)

  // b. Arrow function 
  let/var/const functionName = (param1, param2, ....) => {
    // body 
    return "";
  }
  const result = functionName(arg1, arg2, ....)

  // c. Assignemnt function 
  const functionName = function(param1, param2, ....) {
    // body 
    return "";
  }
  const result = functionName(arg1, arg2, ....);

  // d. object assign 
  const functionObj = {
    functionName(param1, param2, ....) {
      // general function 
      return "";
    },
    functionName: (param1, param2, ...) => {
      // arrow function 
      // `this` scope is only block 
      return ;
    },
    functionName: function(param1, param2, ....) {
      // body, 
      return;
    }
  }
  const result = functionObj.functionName(arg1, arg2, ...)


  // e. Class assignment 
  class ClassName{
    functionName(param1, param2, ...) {
      // body 
      return;
    }

    functionName = function(param1, param2, ...) {
      // body
      return ;
    }

    functionName = (param1, param2, ...) => {
      // body
      return ;
    }
  }
  const obj = new ClassName()
  const result = obj.functionName(arg1, arg2, ...);
```

### Functions Practice: 

```js
// Create a function to generate a random integer number upto 0-n
// Create a function to generate a random alphanumeric string of n length 
// Crdate a js function to uppercase the first letter of a sentence 
  // input: hello there, How are you?
  // output: Hello There, How Are You?
// 100000 => Npr. 1,00,000
```


```js

// const dbQuery = async () => {
// industry standard / modern js 
async function dbQuery() {      // returns an object of Promise
  // db query
    // 2sec
  return ""
}

const responseBuild = () => {
  //  response build query
    // 100ms
}


const login = () => {
  // async function or promise has to be handled 
  let loading = true
  validation();   // 1
  dbQuery()   // 2
  responseBuild() // 100ms    // executes first
  // return
   
}

login()
// button click => trigger login()
```




```js
  async function functionName() {
    // return "Data" // resolve 
    // throw  "Exception"   // exception/reject
  }

  function functionName() {
    return new Promise((res, rej) => {
      // res("Data")
      // rej("Exception")
    })
  }

  const functionName = async () => {
    // return "Data" // resolve Dataa
    // throw "Exception" // 
  }


  a(b(c(d())))
    // d() => c(arg) => b(arg) => a(arg)


  const handler = async() => {
    try {
      const res = await functionName()
      await functionName1()
    } catch(exception) {
      //
    }
  }
  handler()


  // handling 
  functioName()
    .then((res) => {
      // resolve 
      return functionName1()
    })
    .then((res1) => {
      // resolve of functionName1
    })
    .catch((exception) => {
      // exception of functionName as well as functionName1
    })
    .finally(() => {
      // suitable for both scenario
    })
```



```jsx

const Login = () => {

  // 
  const login = async() => {
    try{
      // library or package 
       // fetch(), axios
      // let result = await fetch()
    } catch(exception) {
      // 
    }
  }

  return <form>
    <button type='submit'>Login</button>
  </form>
}
```