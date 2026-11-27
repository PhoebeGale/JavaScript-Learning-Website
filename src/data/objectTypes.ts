
export type ObjectTypeSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type ObjectTypeLesson = {
  title: string
  description: string
  sections: ObjectTypeSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const objectTypesIntroduction = {
  title: 'Types of Objects in JavaScript',
  category: 'Types of Objects',
  description:
    'Explore JavaScript objects and built-in object types that help you organize data, perform calculations, work with dates, and handle text.',
  sections: [
    {
      heading: 'What is an object?',
      paragraphs: [
        'An object is a collection of properties, where each property has a key and a value. Objects help group related information and behavior together.',
        'JavaScript includes built-in objects that provide ready-made features. You can also create your own objects to represent things such as students, products, or accounts.',
      ],
    },
    {
      heading: 'Common object types',
      paragraphs: [
        'JavaScript provides several built-in objects for different purposes. Understanding what each one does helps you choose the right tool for your program.',
      ],
      bullets: [
        'Object Literal — creates an object using properties written inside curly braces.',
        'Array — stores an ordered collection of values.',
        'Date — represents dates and times.',
        'Math — provides mathematical constants and functions.',
        'String Object — provides methods and properties for working with text.',
        'Number Object — provides numeric constants and methods.',
        'Function — represents executable code that can be called.',
        'RegExp — represents a regular expression used for matching text patterns.',
      ],
    },
    {
      heading: 'Primitive values and objects',
      paragraphs: [
        'Strings and numbers are primitive values, while String and Number objects are wrapper objects. In everyday JavaScript, primitive strings and numbers are generally preferred.',
        'Arrays and functions are also objects in JavaScript, although they have specialized behavior and their own built-in methods.',
      ],
    },
  ],
}

export const objectTypeLessons: Record<string, ObjectTypeLesson> = {
  'Object Literal': {
    title: 'Object Literals',
    description:
      'Learn how to create objects with properties that describe related information.',
    sections: [
      {
        heading: 'What is an object literal?',
        paragraphs: [
          'An object literal creates an object by placing properties inside curly braces. Each property consists of a key and a value separated by a colon.',
          'Properties can store strings, numbers, Booleans, arrays, functions, or other objects.',
        ],
      },
      {
        heading: 'Accessing properties',
        paragraphs: [
          'Use dot notation or bracket notation to access a property. Dot notation is convenient for known property names, while bracket notation can use a variable as the key.',
        ],
      },
    ],
    code: `const student = {
  name: "Phoebe",
  course: "BSIT",
  year: 4
};

console.log(student.name);
console.log(student["course"]);
console.log(student.year);`,
    output: `Phoebe
BSIT
4`,
    explanation: [
      'The curly braces create an object literal.',
      'The name, course, and year properties store related information.',
      'Dot notation accesses the name and year properties.',
      'Bracket notation accesses the course property using its key.',
    ],
    practice:
      'Create an object for a favorite book with title, author, and year properties. Print each property using dot notation.',
  },

  Array: {
    title: 'The Array Object',
    description:
      'Explore the Array object and the methods used to manage ordered collections.',
    sections: [
      {
        heading: 'Understanding arrays',
        paragraphs: [
          'An array stores an ordered collection of elements. Each element has an index that starts at zero.',
          'Arrays provide methods for adding, removing, searching, and transforming elements.',
        ],
      },
      {
        heading: 'Useful array methods',
        bullets: [
          'push() adds an element to the end.',
          'pop() removes the last element.',
          'includes() checks whether a value exists.',
          'map() creates a new array by transforming elements.',
          'filter() creates a new array containing elements that pass a condition.',
        ],
      },
    ],
    code: `const scores = [85, 90, 78];

scores.push(95);

console.log(scores);
console.log(scores.includes(90));
console.log(scores.map(score => score + 5));`,
    output: `[ 85, 90, 78, 95 ]
true
[ 90, 95, 83, 100 ]`,
    explanation: [
      'The scores array begins with three numeric elements.',
      'push(95) adds 95 to the end of the array.',
      'includes(90) returns true because 90 is present.',
      'map() creates a new array with 5 added to every score without changing the original elements.',
    ],
    practice:
      'Create an array of three numbers. Add another number, check whether it exists with includes(), and use map() to double each number.',
  },

  Date: {
    title: 'The Date Object',
    description:
      'Learn how to create dates and retrieve date and time information.',
    sections: [
      {
        heading: 'What is the Date object?',
        paragraphs: [
          'The Date object represents a specific point in time. It can be used to retrieve the current date, inspect date components, and compare dates.',
          'JavaScript dates are based on timestamps measured in milliseconds since January 1, 1970, UTC.',
        ],
      },
      {
        heading: 'Common Date methods',
        bullets: [
          'getFullYear() returns the year in local time.',
          'getMonth() returns the month from 0 to 11.',
          'getDate() returns the day of the month.',
          'getDay() returns the day of the week from 0 to 6.',
          'toISOString() returns a standardized UTC date-time string.',
        ],
      },
    ],
    code: `const date = new Date("2026-01-15T12:00:00Z");

console.log(date.getUTCFullYear());
console.log(date.getUTCMonth() + 1);
console.log(date.getUTCDate());
console.log(date.toISOString());`,
    output: `2026
1
15
2026-01-15T12:00:00.000Z`,
    explanation: [
      'new Date() creates a Date object from the supplied date-time string.',
      'getUTCFullYear() returns the year in UTC.',
      'getUTCMonth() returns a zero-based month, so adding 1 produces the usual calendar month number.',
      'getUTCDate() returns the day of the month in UTC.',
      'toISOString() formats the date and time in UTC.',
    ],
    practice:
      'Create a Date object using a date-time string. Print its UTC year, month, and day.',
  },

  Math: {
    title: 'The Math Object',
    description:
      'Use JavaScript mathematical constants and methods to perform common calculations.',
    sections: [
      {
        heading: 'What is the Math object?',
        paragraphs: [
          'Math is a built-in object that provides mathematical constants and functions. Unlike Date, it is not a constructor and is not used with new.',
        ],
      },
      {
        heading: 'Common Math methods',
        bullets: [
          'Math.round() rounds to the nearest integer.',
          'Math.floor() rounds down.',
          'Math.ceil() rounds up.',
          'Math.abs() returns the absolute value.',
          'Math.max() returns the largest supplied number.',
          'Math.random() returns a pseudorandom number from 0 inclusive to 1 exclusive.',
        ],
      },
    ],
    code: `console.log(Math.round(4.6));
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
console.log(Math.abs(-12));
console.log(Math.max(8, 15, 3));
console.log(Math.PI);`,
    output: `5
4
5
12
15
3.141592653589793`,
    explanation: [
      'Math.round(4.6) rounds 4.6 to 5.',
      'Math.floor(4.9) rounds down to 4.',
      'Math.ceil(4.1) rounds up to 5.',
      'Math.abs(-12) returns the non-negative value 12.',
      'Math.max() returns the largest argument, which is 15.',
      'Math.PI provides the value of pi.',
    ],
    practice:
      'Use Math methods to round 7.8, round down 7.8, find the absolute value of -20, and find the largest of three numbers.',
  },

  'String Object': {
    title: 'The String Object',
    description:
      'Learn about the String wrapper object and the methods used to work with text.',
    sections: [
      {
        heading: 'String primitives and String objects',
        paragraphs: [
          'Most text in JavaScript is stored as a primitive string, such as "Hello". The String() function can convert values to strings.',
          'Using new String() creates a String object instead of a primitive string. This is usually unnecessary and can lead to confusing comparisons.',
        ],
      },
      {
        heading: 'Useful string methods',
        bullets: [
          'toUpperCase() converts letters to uppercase.',
          'toLowerCase() converts letters to lowercase.',
          'includes() checks whether text contains another string.',
          'slice() extracts part of a string.',
          'trim() removes whitespace from both ends.',
        ],
      },
    ],
    code: `const message = "  Hello JavaScript  ";

console.log(message.trim());
console.log(message.toUpperCase());
console.log(message.includes("Java"));
console.log(message.slice(2, 7));
console.log(typeof new String("Hello"));`,
    output: `Hello JavaScript
  HELLO JAVASCRIPT  
true
Hello
object`,
    explanation: [
      'trim() removes whitespace from the beginning and end.',
      'toUpperCase() returns a new uppercase string.',
      'includes("Java") checks whether the text contains Java.',
      'slice(2, 7) extracts characters starting at index 2 and ending before index 7.',
      'new String() creates a wrapper object, so typeof returns "object".',
    ],
    practice:
      'Create a string with extra spaces. Use trim(), convert it to lowercase, and check whether it contains a word of your choice.',
  },

  'Number Object': {
    title: 'The Number Object',
    description:
      'Explore Number properties and methods for checking and formatting numeric values.',
    sections: [
      {
        heading: 'What is the Number object?',
        paragraphs: [
          'Number is a built-in object that provides constants and methods for working with numeric values.',
          'Ordinary numeric values are primitives. Number() converts a value to a number, while new Number() creates a wrapper object and is generally discouraged.',
        ],
      },
      {
        heading: 'Useful Number methods and properties',
        bullets: [
          'Number.isInteger() checks whether a value is an integer.',
          'Number.isNaN() checks whether a value is NaN.',
          'Number.isFinite() checks whether a value is finite.',
          'Number.MAX_SAFE_INTEGER gives the largest integer that JavaScript can represent safely.',
          'toFixed() formats a number with a specified number of decimal places.',
        ],
      },
    ],
    code: `const price = 19.567;

console.log(Number.isInteger(10));
console.log(Number.isNaN(NaN));
console.log(Number.isFinite(price));
console.log(price.toFixed(2));
console.log(Number.MAX_SAFE_INTEGER);`,
    output: `true
true
true
19.57
9007199254740991`,
    explanation: [
      'Number.isInteger(10) returns true because 10 is an integer.',
      'Number.isNaN(NaN) returns true because the supplied value is NaN.',
      'Number.isFinite(price) returns true because price is a finite number.',
      'toFixed(2) returns a string formatted to two decimal places.',
      'MAX_SAFE_INTEGER provides the largest safely representable integer.',
    ],
    practice:
      'Check whether 25 is an integer, whether NaN is NaN, and format 12.345 to two decimal places using toFixed().',
  },

  Function: {
    title: 'The Function Object',
    description:
      'Understand how functions behave as objects and how they can be stored, passed, and called.',
    sections: [
      {
        heading: 'What is a Function object?',
        paragraphs: [
          'Functions are callable objects in JavaScript. They can accept parameters, return values, and be assigned to variables or passed to other functions.',
          'Functions can also have properties, although this is less common in everyday code.',
        ],
      },
      {
        heading: 'Functions as values',
        paragraphs: [
          'Because functions are first-class values, you can pass them as arguments, return them from other functions, and store them in object properties.',
        ],
      },
    ],
    code: `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Phoebe"));
console.log(typeof greet);
console.log(greet.name);
console.log(greet.length);`,
    output: `Hello, Phoebe!
function
greet
1`,
    explanation: [
      'The greet function accepts one parameter named name.',
      'Calling greet("Phoebe") returns a greeting.',
      'The typeof operator returns "function" for a function.',
      'The name property returns the function name.',
      'The length property reports the number of parameters before the first one with a default value.',
    ],
    practice:
      'Create a function that accepts two numbers and returns their sum. Print the result, its name, and its length.',
  },

  RegExp: {
    title: 'The RegExp Object',
    description:
      'Learn how regular expressions help search for and match text patterns.',
    sections: [
      {
        heading: 'What is RegExp?',
        paragraphs: [
          'A regular expression describes a pattern used to search, match, or replace text.',
          'You can create a regular expression using a literal enclosed in slashes or with the RegExp constructor.',
        ],
      },
      {
        heading: 'Common pattern flags and methods',
        bullets: [
          'The i flag makes matching case-insensitive.',
          'The g flag allows repeated matches across a string.',
          'test() checks whether a pattern matches.',
          'match() retrieves matching text.',
          'replace() substitutes matched text.',
        ],
      },
    ],
    code: `const pattern = /javascript/i;
const text = "I am learning JavaScript.";

console.log(pattern.test(text));
console.log(text.match(pattern)[0]);
console.log(text.replace(pattern, "TypeScript"));`,
    output: `true
JavaScript
I am learning TypeScript.`,
    explanation: [
      'The pattern matches the word javascript without considering letter case.',
      'test() returns true because the text contains a matching word.',
      'match() returns the matched text, preserving its capitalization in the original string.',
      'replace() returns a new string with the matched text replaced.',
    ],
    practice:
      'Create a regular expression that matches the word "cat" without considering capitalization. Test it against a sentence and replace the match with "dog".',
  },
}
