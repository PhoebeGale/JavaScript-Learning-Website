
export type ArrayTypeSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type ArrayTypeLesson = {
  title: string
  description: string
  sections: ArrayTypeSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const arrayTypesIntroduction = {
  title: 'Array Types in JavaScript',
  category: 'Array Types',
  description:
    'Learn how JavaScript arrays store, organize, and manage collections of values, from simple lists to nested arrays and objects.',
  sections: [
    {
      heading: 'What is an array?',
      paragraphs: [
        'An array is a special type of object used to store an ordered collection of values. Each element has an index that starts at zero.',
        'Arrays are useful when you need to keep multiple related values in one variable instead of creating a separate variable for every item.',
      ],
    },
    {
      heading: 'Different ways to organize array data',
      paragraphs: [
        'Arrays can contain numbers, strings, values of mixed types, other arrays, or objects. The type of data stored depends on what your program needs.',
      ],
      bullets: [
        'Number Array — stores numeric values.',
        'String Array — stores text values.',
        'Mixed-Type Array — contains values of different types.',
        'Nested / 2D Array — contains arrays inside another array.',
        'Array of Objects — stores multiple objects in one array.',
      ],
    },
    {
      heading: 'Accessing array elements',
      paragraphs: [
        'Use bracket notation and an index to access an element. Since indexing starts at zero, the first element is at index 0 and the second is at index 1.',
        'The length property returns the number of elements in an array. Array methods such as push(), pop(), map(), and filter() help you work with array data.',
      ],
    },
  ],
}

export const arrayTypeLessons: Record<string, ArrayTypeLesson> = {
  'Number Array': {
    title: 'Number Arrays',
    description:
      'Learn how to store and process numeric values using arrays.',
    sections: [
      {
        heading: 'What is a Number Array?',
        paragraphs: [
          'A Number Array is an array whose elements are intended to be numeric values. It is useful for storing scores, prices, measurements, quantities, and other numerical data.',
          'JavaScript does not enforce a single element type for an array, so the programmer is responsible for keeping the values consistent when needed.',
        ],
      },
      {
        heading: 'Working with numeric arrays',
        paragraphs: [
          'You can access individual numbers using indexes and use array methods to add or remove values. You can also use reduce() to calculate a total.',
        ],
        bullets: [
          'Use indexes to access individual numbers.',
          'Use push() to add a number to the end.',
          'Use reduce() to calculate a total or another accumulated result.',
        ],
      },
    ],
    code: `const scores = [85, 90, 78, 92];

console.log(scores[0]);
console.log(scores.length);

const total = scores.reduce(
  (sum, score) => sum + score,
  0
);

console.log(total);`,
    output: `85
4
345`,
    explanation: [
      'The scores array stores four numeric values.',
      'The index 0 accesses the first score, which is 85.',
      'The length property returns 4 because the array contains four elements.',
      'reduce() adds every score to the running total, producing 345.',
    ],
    practice:
      'Create an array containing five quiz scores. Print the first score, display the number of scores, and calculate their total using reduce().',
  },

  'String Array': {
    title: 'String Arrays',
    description:
      'Learn how to store and manipulate collections of text using arrays.',
    sections: [
      {
        heading: 'What is a String Array?',
        paragraphs: [
          'A String Array stores text values such as names, subjects, cities, or favorite foods.',
          'String arrays are useful when a program needs to display a list of labels, search for text, or process multiple text values.',
        ],
      },
      {
        heading: 'Working with string arrays',
        bullets: [
          'Use includes() to check whether a value exists.',
          'Use push() to add another string.',
          'Use join() to combine array elements into one string.',
          'Use map() to transform each string.',
        ],
      },
    ],
    code: `const fruits = ["Apple", "Mango", "Orange"];

console.log(fruits[1]);

fruits.push("Banana");

console.log(fruits.includes("Mango"));
console.log(fruits.join(", "));`,
    output: `Mango
true
Apple, Mango, Orange, Banana`,
    explanation: [
      'The fruits array stores four potential fruit names, initially containing three.',
      'The index 1 accesses Mango, the second element.',
      'push() adds Banana to the end of the array.',
      'includes() checks whether Mango exists and returns true.',
      'join(", ") combines all elements into a single string separated by commas.',
    ],
    practice:
      'Create an array of five favorite foods. Add another food with push(), check whether one food exists using includes(), and display the list using join().',
  },

  'Mixed-Type Array': {
    title: 'Mixed-Type Arrays',
    description:
      'Understand how a single JavaScript array can contain values of different data types.',
    sections: [
      {
        heading: 'What is a Mixed-Type Array?',
        paragraphs: [
          'A Mixed-Type Array contains elements of different types, such as strings, numbers, Booleans, and even objects.',
          'JavaScript allows mixed-type arrays, but keeping elements consistent is often easier to maintain unless your program specifically needs different kinds of values together.',
        ],
      },
      {
        heading: 'Identifying element types',
        paragraphs: [
          'You can use typeof to inspect individual elements. Remember that typeof returns "object" for arrays and null, so Array.isArray() is useful when you need to identify arrays specifically.',
        ],
      },
    ],
    code: `const mixedData = [
  "Phoebe",
  21,
  true,
  null
];

console.log(mixedData[0]);
console.log(typeof mixedData[1]);
console.log(typeof mixedData[2]);
console.log(mixedData[3] === null);`,
    output: `Phoebe
number
boolean
true`,
    explanation: [
      'The mixedData array contains a string, a number, a Boolean, and null.',
      'Index 0 accesses the string "Phoebe".',
      'typeof identifies the second element as a number.',
      'typeof identifies the third element as a Boolean.',
      'The final comparison checks whether the fourth element is null.',
    ],
    practice:
      'Create a mixed-type array containing your name, age, a Boolean value, and null. Print each element and check the type of at least two elements.',
  },

  'Nested / 2D Array': {
    title: 'Nested and Two-Dimensional Arrays',
    description:
      'Learn how arrays can contain other arrays to represent grouped or table-like data.',
    sections: [
      {
        heading: 'What is a Nested Array?',
        paragraphs: [
          'A nested array is an array that contains one or more arrays as its elements. A two-dimensional array commonly represents rows and columns, similar to a table.',
          'To access a value in a two-dimensional array, use one index to select the inner array and another index to select the value inside it.',
        ],
      },
      {
        heading: 'Accessing rows and columns',
        bullets: [
          'The first index selects the row.',
          'The second index selects the element within that row.',
          'Nested loops can process every element in a two-dimensional array.',
        ],
      },
    ],
    code: `const scores = [
  [85, 90, 88],
  [78, 92, 84],
  [95, 87, 91]
];

console.log(scores[0][1]);
console.log(scores[1][2]);
console.log(scores[2][0]);`,
    output: `90
84
95`,
    explanation: [
      'The scores array contains three inner arrays, each representing a row.',
      'scores[0][1] accesses the second element in the first row, which is 90.',
      'scores[1][2] accesses the third element in the second row, which is 84.',
      'scores[2][0] accesses the first element in the third row, which is 95.',
    ],
    practice:
      'Create a two-dimensional array with three rows and two numbers per row. Print the first number in the second row and the second number in the third row.',
  },

  'Array of Objects': {
    title: 'Arrays of Objects',
    description:
      'Learn how to store multiple structured records in an array and access their properties.',
    sections: [
      {
        heading: 'What is an Array of Objects?',
        paragraphs: [
          'An Array of Objects stores multiple objects in a single array. Each object can represent a record, such as a student, product, book, or employee.',
          'This structure is common in web applications because data is often returned as a list of records from an API or database.',
        ],
      },
      {
        heading: 'Accessing and processing objects',
        paragraphs: [
          'Use an array index to select an object, then use dot notation to access its properties. Methods such as map() and filter() can process collections of objects.',
        ],
        bullets: [
          'Use students[0].name to access the first student’s name.',
          'Use map() to create a list of property values.',
          'Use filter() to find objects that meet a condition.',
        ],
      },
    ],
    code: `const students = [
  { name: "Phoebe", grade: 90 },
  { name: "Alex", grade: 85 },
  { name: "Jamie", grade: 95 }
];

console.log(students[0].name);

const names = students.map(
  student => student.name
);

console.log(names);

const topStudents = students.filter(
  student => student.grade >= 90
);

console.log(topStudents.length);`,
    output: `Phoebe
[ 'Phoebe', 'Alex', 'Jamie' ]
2`,
    explanation: [
      'The students array contains three objects, each with a name and grade property.',
      'students[0].name accesses the name property of the first object.',
      'map() creates a new array containing the name of each student.',
      'filter() creates a new array containing students whose grades are at least 90.',
      'The length property reports that two students meet the condition.',
    ],
    practice:
      'Create an array of three products. Give each product a name and price. Print the first product’s name, create an array of all product names with map(), and use filter() to find products under a price you choose.',
  },
}
