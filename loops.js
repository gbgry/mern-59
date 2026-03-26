// // Iteration or Repetation
// let i = 11; // i = 1

// // do-while, while, for
// // do-while
// do {
//   //
//   console.log(i); // 1 2 3 .... 10
//   i++; // i = 2      // i = 11
// } while (i <= 10); // i <= 10, 11 <= 10 => false

// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }


// let  n = 10;    // => factorial => 10 * 9* 8* 7 
// let factorial = 1;

// for(let i = 1; i <= n; i++) {
//   factorial = factorial * i;    // 24
//   console.log(`Loop ${i}  value: ${factorial}`)
// }
// console.log(`Total: ${factorial}`)




// // let i = 1;
// i = 1;
// for (;; ) {
//   if(i > 10) {
//     // terminate 
//     break;
//   }
//   console.log(i);
//   i++;
// }


// data repeatition 
const cousers = [
  {
    id: 1,
    name: "Web Design / Front End Development",
    relatedCourse: null,
  },
  {
    id: 2,
    name: "AI",
    relatedCourse: [
      {
        id: 3,
        name: "AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training",
        relatedCourse: null,
      },
      {
        id: 4,
        name: "AI for Everyone",
        relatedCourse: null,
      },
      {
        id: 5,
        name: "Prompt Engineering",
        relatedCourse: null,
      },
    ],
  },
  {
    id: 6,
    name: "Python",
    relatedCourse: [
      {
        id: 7,
        name: "Python & Django Training",
        relatedCourse: null,
      },
      {
        id: 3,
        name: "AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training",
        relatedCourse: null,
      },
      {
        id: 8,
        name: "Data Science & ML with Python",
        relatedCourse: null,
      },
      {
        id: 9,
        name: "Advanced Data Analysis with Python",
        relatedCourse: null,
      },
    ],
  },
  {
    id: 10,
    name: "Digital Marketing",
    relatedCourse: [
      {
        id: 11,
        name: "Digitial Marketing 360",
        relatedCourse: null,
      },
      {
        id: 12,
        name: "SEO",
        relatedCourse: null,
      },
    ],
  },
];

let coursesCounts = cousers.length;   // 4

for(let i = 0; i < coursesCounts; i++) {     // i <= coursesCount, 0-1-2-3
  console.log(cousers[i].name);
  if(cousers[i].relatedCourse) {      // null, []
    //loop 
    const relatedCourseLen = cousers[i].relatedCourse.length;

    for (let j = 0; j < relatedCourseLen; j++) {
      console.log("    " + cousers[i].relatedCourse[j].name);
      // loop
    }
  }
  
}

// console.log(cousers[0].name);
//
// console.log(cousers[1].name);
// console.log("    " + cousers[1].relatedCourse[0].name);
// console.log("    " + cousers[1].relatedCourse[1].name);
// console.log("    " + cousers[1].relatedCourse[2].name);
//
// console.log(cousers[2].name);
// console.log("    " + cousers[2].relatedCourse[0].name);
// console.log("    " + cousers[2].relatedCourse[1].name);
// console.log("    " + cousers[2].relatedCourse[2].name);


// Web Design / Front End Development

// AI 
//    AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training
//    AI for Everyone
//    Prompt Engineering
// Python
//    AI with Python: Machine Learning, Deep Learning & Generative AI (LLMs) Training
//    Data Science & ML with Python
//    Advanced Data Analysis with Python