// Encapsulation, Abstraction, inheritance, polymorphism
class User {
  name; 
  email;
  address; 
}

class Writer extends User {
}



class Blog {
  // data properties 
  title;
  detail;
  image;
  writer;   // assigned with User class
  postedDate;
  // visibility
  viewCount;      // 
}



// console.log(title)    /// unefined
const blog1 = new Blog()
blog1.title = "Blog Title"
blog1.detail = "lorem ipsum ....."
blog1.image = "https://placehold.co/100x100"
blog1.writer = "Sandesh Bhattarai"
blog1.postedDate = "2026-01-01"





const obj = new Promise(() => {})

let randomNumb = Math.random()

const date = new Date()
const str = new String()