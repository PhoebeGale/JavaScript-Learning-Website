
export type DataTypeSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type DataTypeLesson = {
  title: string
  description: string
  sections: DataTypeSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const dataTypesIntroduction = {
  title: 'Data Types in JavaScript',
  category: 'Data Types',
  description:
    'Learn how JavaScript represents different kinds of values, from text and numbers to logical values and collections of data.',
  sections: [
    {
      heading: 'What is a data type?',
      paragraphs: [
        'A data type describes the kind of value a variable holds. JavaScript uses data types to determine how values can be represented and what operations can be performed on them.',
        'JavaScript is dynamically typed, which means you do not need to declare a variable’s data type when creating it. A variable can also hold values of different types at different points in a program.',
      ],
    },
    {
      heading: 'Primitive and non-primitive types',
      paragraphs: [
        'JavaScript has seven primitive types: String, Number, BigInt, Boolean, Undefined, Null, and Symbol. Primitive values represent individual pieces of data.',
        'Objects are non-primitive values. Arrays and many other built-in structures are also objects in JavaScript.',
      ],
    },
    {
      heading: 'Checking a value’s type',
      paragraphs: [
        'The typeof operator returns a string indicating the type of a value. It is useful when inspecting variables and understanding what your code is working with.',
      ],
      bullets: [
        'typeof "Hello" returns "string".',
        'typeof 25 returns "number".',
        'typeof true returns "boolean".',
        'typeof undefined returns "undefined".',
        'typeof null returns "object" due to a historical JavaScript behavior.',
      ],
    },
  ],
}

export const dataTypeLessons: Record<string, DataTypeLesson> = {
  String: {
    title: 'The String Data Type',
    description:
      'Learn how to represent and work with text in JavaScript.',
    sections: [
      {
        heading: 'What is a String?',
        paragraphs: [
          'A string is a sequence of characters used to represent text. Strings can contain letters, numbers, spaces, and symbols.',
          'You can create strings using single quotes, double quotes, or backticks. Backticks also support template literals, which allow expressions to be embedded inside a string.',
        ],
      },
      {
        heading: 'Common string operations',
        paragraphs: [
          'You can combine strings using the + operator, access individual characters using bracket notation, and find a string’s length with the length property.',
        ],
        bullets: [
          'Use + to concatenate strings.',
          'Use .length to count characters.',
          'Use template literals to insert expressions into text.',
        ],
      },
    ],
    code: `const firstName = "Phoebe";
const greeting = 'Hello';
const message = \`\${greeting}, \${firstName}!\`;

console.log(message);
console.log(firstName.length);
console.log(firstName[0]);`,
    output: `Hello, Phoebe!
6
P`,
    explanation: [
      'The firstName variable stores a string containing a name.',
      'The greeting variable stores another string using single quotes.',
      'The backticks create a template literal that inserts both variables into a message.',
      'The length property returns the number of characters, and [0] accesses the first character.',
    ],
    practice:
      'Create a variable containing your favorite food. Print a sentence using a template literal and display the length of your food string.',
  },

  Number: {
    title: 'The Number Data Type',
    description:
      'Understand how JavaScript represents integers, decimals, and other numeric values.',
    sections: [
      {
        heading: 'What is a Number?',
        paragraphs: [
          'The Number type represents both whole numbers and decimal numbers. JavaScript uses the same Number type for values such as 10, -5, and 3.14.',
          'Most ordinary JavaScript numbers use the IEEE 754 double-precision floating-point format. This means some decimal calculations may produce small precision differences.',
        ],
      },
      {
        heading: 'Working with numbers',
        paragraphs: [
          'JavaScript supports arithmetic operators such as addition, subtraction, multiplication, division, and remainder.',
        ],
        bullets: [
          '+ adds values.',
          '- subtracts values.',
          '* multiplies values.',
          '/ divides values.',
          '% returns the remainder.',
        ],
      },
    ],
    code: `const price = 50;
const quantity = 3;
const total = price * quantity;

console.log(total);
console.log(10 / 3);
console.log(10 % 3);
console.log(typeof price);`,
    output: `150
3.3333333333333335
1
number`,
    explanation: [
      'The price and quantity variables store numeric values.',
      'Multiplication calculates the total price.',
      'Dividing 10 by 3 produces a decimal approximation.',
      'The remainder operator returns 1 because 10 divided by 3 leaves a remainder of 1.',
      'The typeof operator identifies price as a number.',
    ],
    practice:
      'Create variables for the price and quantity of an item. Calculate the total cost and print the remainder when 17 is divided by 5.',
  },

  BigInt: {
    title: 'The BigInt Data Type',
    description:
      'Learn how BigInt represents integers that are too large for the ordinary Number type to represent precisely.',
    sections: [
      {
        heading: 'What is BigInt?',
        paragraphs: [
          'BigInt is a primitive data type used to represent integers of arbitrary size, subject to available memory.',
          'You can create a BigInt by adding n to an integer literal or by using the BigInt() function.',
        ],
      },
      {
        heading: 'Using BigInt safely',
        paragraphs: [
          'BigInt and Number values cannot be mixed directly in most arithmetic expressions. Convert values deliberately when working with both types.',
          'BigInt is intended for integers and does not support ordinary decimal fractions.',
        ],
      },
    ],
    code: `const largeNumber = 9007199254740993n;
const anotherNumber = 10n;

console.log(largeNumber + anotherNumber);
console.log(typeof largeNumber);
console.log(100n / 30n);`,
    output: `9007199254741003n
bigint
3n`,
    explanation: [
      'The n suffix creates BigInt literals.',
      'Adding two BigInt values produces another BigInt.',
      'The typeof operator returns "bigint".',
      'BigInt division truncates the fractional part instead of returning a decimal.',
    ],
    practice:
      'Create two BigInt variables, add them together, and print the result. Try dividing one BigInt by another and observe the output.',
  },

  Boolean: {
    title: 'The Boolean Data Type',
    description:
      'Learn how true and false values represent logical conditions in JavaScript.',
    sections: [
      {
        heading: 'What is a Boolean?',
        paragraphs: [
          'A Boolean is a primitive data type with only two possible values: true and false.',
          'Booleans are commonly used in conditions, comparisons, and decision-making statements.',
        ],
      },
      {
        heading: 'Comparisons and conditions',
        paragraphs: [
          'Comparison operators such as ===, !==, >, and < produce Boolean results. Those results can be used in if statements to control program behavior.',
        ],
      },
    ],
    code: `const isLoggedIn = true;
const age = 20;
const canRegister = age >= 18;

console.log(isLoggedIn);
console.log(canRegister);
console.log(5 === "5");`,
    output: `true
true
false`,
    explanation: [
      'isLoggedIn stores the Boolean value true.',
      'The comparison age >= 18 evaluates to true because age is 20.',
      'Strict equality checks both value and type, so the number 5 is not strictly equal to the string "5".',
    ],
    practice:
      'Create a Boolean variable named hasAccount. Compare two numbers and print whether the first number is greater than the second.',
  },

  Undefined: {
    title: 'The Undefined Data Type',
    description:
      'Understand what undefined means and when JavaScript uses it.',
    sections: [
      {
        heading: 'What is undefined?',
        paragraphs: [
          'undefined is a primitive value that commonly indicates a variable has been declared but has not been assigned a value.',
          'It can also appear when accessing a missing object property or when a function does not explicitly return a value.',
        ],
      },
      {
        heading: 'Checking for undefined',
        paragraphs: [
          'You can use typeof or strict equality to check for undefined. Initializing variables intentionally can make programs easier to understand.',
        ],
      },
    ],
    code: `let username;

console.log(username);
console.log(typeof username);
console.log(username === undefined);

const user = {};
console.log(user.email);`,
    output: `undefined
undefined
true
undefined`,
    explanation: [
      'username is declared but has not been assigned a value.',
      'The typeof operator returns the string "undefined".',
      'Strict equality confirms that username equals undefined.',
      'The email property does not exist on user, so accessing it returns undefined.',
    ],
    practice:
      'Declare a variable without assigning a value. Print it, check its type, and then assign a string and print it again.',
  },

  Null: {
    title: 'The Null Data Type',
    description:
      'Learn how null represents an intentional absence of a value.',
    sections: [
      {
        heading: 'What is null?',
        paragraphs: [
          'null is a primitive value commonly used to represent an intentional absence of an object or value.',
          'Unlike an uninitialized variable, assigning null explicitly indicates that no value is currently being represented.',
        ],
      },
      {
        heading: 'Null versus undefined',
        paragraphs: [
          'undefined often indicates that a value has not been assigned or is missing. null is commonly used when a programmer intentionally sets a value to represent nothing.',
          'A historical JavaScript behavior makes typeof null return "object". Use a direct comparison with null when checking for it.',
        ],
      },
    ],
    code: `let selectedItem = null;

console.log(selectedItem);
console.log(selectedItem === null);
console.log(typeof selectedItem);`,
    output: `null
true
object`,
    explanation: [
      'selectedItem is explicitly assigned null.',
      'Strict equality confirms that the value is null.',
      'The typeof operator returns "object" for null because of a longstanding language quirk.',
    ],
    practice:
      'Create a variable named selectedColor and assign null. Check whether it equals null, then assign a color string and print the new value.',
  },

  Array: {
    title: 'The Array Data Type',
    description:
      'Learn how arrays store ordered collections of values in JavaScript.',
    sections: [
      {
        heading: 'What is an Array?',
        paragraphs: [
          'An array is an object used to store an ordered collection of values. Each element has an index starting at zero.',
          'Arrays can contain values of different types, and their length can change as elements are added or removed.',
        ],
      },
      {
        heading: 'Accessing and changing elements',
        paragraphs: [
          'Use bracket notation to access or update an element. The length property reports how many elements are in the array, and methods such as push() add elements to the end.',
        ],
      },
    ],
    code: `const fruits = ["Apple", "Mango", "Orange"];

console.log(fruits[0]);
console.log(fruits.length);

fruits.push("Banana");
console.log(fruits);`,
    output: `Apple
3
[ 'Apple', 'Mango', 'Orange', 'Banana' ]`,
    explanation: [
      'The array stores three strings in a specific order.',
      'Index 0 accesses the first element, Apple.',
      'The length property returns 3 before a new element is added.',
      'push() appends Banana to the end of the array.',
    ],
    practice:
      'Create an array containing three favorite foods. Print the second item, add another food using push(), and print the updated array.',
  },

  Object: {
    title: 'The Object Data Type',
    description:
      'Learn how objects group related information into named properties.',
    sections: [
      {
        heading: 'What is an Object?',
        paragraphs: [
          'An object is a collection of properties. Each property associates a key with a value.',
          'Objects are useful for representing entities such as a student, product, or account, where several related values belong together.',
        ],
      },
      {
        heading: 'Accessing object properties',
        paragraphs: [
          'Use dot notation when a property name is a valid identifier. Bracket notation is useful when a key is stored in a variable or contains characters that prevent dot notation.',
        ],
      },
    ],
    code: `const student = {
  name: "Phoebe",
  course: "BSIT",
  year: 4
};

console.log(student.name);
console.log(student.course);
console.log(student.year);
console.log(typeof student);`,
    output: `Phoebe
BSIT
4
object`,
    explanation: [
      'The object literal creates an object with three properties.',
      'Dot notation accesses the name property.',
      'The course and year properties store additional information about the student.',
      'The typeof operator returns "object" for this object.',
    ],
    practice:
      'Create an object representing a book with title, author, and year properties. Print each property using dot notation.',
  },
}
