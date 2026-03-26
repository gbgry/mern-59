// Recursive function 
  // function that calls self 
// definition
const printTillN = (i) => {     // i = 2
  if(i <= 10) {                 // i <= 10 => 2 <= 10 = true
    console.log(i);                 // output 1  2
    i++;                            // i = 3
    printTillN(i)                   // printTillN(3)
  }                             // end
}

// function call
printTillN(1)     // i = 1

// document 

const documentData = [
  {
    title: "Chapter 1",
    content: "",
    section: [
      {
        title: "Section 1.1 ",
        content: "....",
        section: [
          {
            title: "Section 1.1.1",
            content: "....",
            section: null,
          },
          {
            title: "Section 1.1.2",
            content: "....",
            section: null,
          },
        ],
      },
      {
        title: "Section 1.2 ",
        content: "....",
        section: [
          {
            title: "Section 1.2.1",
            content: "....",
            section: null,
          }
        ],
      },
    ],
  },
];
// Chapter Heading 
  // .....
  // Section
    // Sub-section 
      // Sub-section 
  // Section 
  // Section 
// Chapter 2

// Courses Category
const menu = [
  {
    id: 1,
    name: "Web Design / Front End Development",
    slug: "web-designing-training-in-nepal",
    subCourse: null,
  },
  {
    id: 2,
    name: "Python",
    slug: "python",
    subCourse: [
      {
        id: 3,
        name: "Python & Django Training",
        slug: "python-and-django-training",
        subCourse: [
          {
            id: 5,
            name: "Python and web development",
            subCourse: null
          }
        ],
      },
      {
        id: 4,
        name: "AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training",
        slug: "artificial-intelligence-ai-training",
        subCourse: null,
      },
    ],
  },
];

// Web Design / Front End Development 
// Python
//     Python & Django Training 
//     AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training


const printCourseLevel = (subCourse, i) => {      // i = 1
  if(Array.isArray(subCourse)) {
    let space = "\t".repeat(i);           // space = "\t"
    for(let row of subCourse) {             // 
      console.log(space,row.name)             // \t. Name
      i++;                                                // i = 2
      printCourseLevel(row.subCourse, i)
    }
  }
}

// [0,1,2,3,4]
for(let course of menu) {
  console.log(course.name)
  printCourseLevel(course.subCourse, 1)
}


// clouser ()
// timer , db operations, file handling, I/O related, events, API calls, http request, complex logics 

const validation = () => {
  // logic 
  let x = 10;
  
  const accessProfile = (validationState) => {
    // validation success only allow
    // undefined
    console.log("The value of x", x)    // The value of x is 10
    // return 
  };
  // return true;
  return accessProfile
}


const result = validation();  // x 
result()    // The value of x 10
// accessProfile()    // x = 10
// 
// accessProfile(result)

// run / execute
// accessProfile(result)
// const result = validate()


// // express 
// const access = (value) => {
//   const middleware = (req, res, next) => {
//     //
//     // available value
//   };
//   return middleware
// }
// // 

// const middleware = access("valuedata ")
// middleware()  // value
// // value 