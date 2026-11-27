
export type QuestionType = "multiple-choice" | "true-false";

export interface ChallengeQuestion {
  id: number;
  type: QuestionType;
  question: string;
  choices: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ChallengeSection {
  id: string;
  title: string;
  description: string;
  questions: ChallengeQuestion[];
}

export const challengeSections: ChallengeSection[] = [
  {
    id: "javascript-basics",
    title: "JavaScript Basics",
    description: "Test your understanding of JavaScript fundamentals.",
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Which statement best describes JavaScript?",
        choices: [
          "A markup language used to structure web pages",
          "A programming language used to add interactivity to websites",
          "A database management system",
          "A styling language used to design websites",
        ],
        correctAnswer: "A programming language used to add interactivity to websites",
        explanation:
          "JavaScript is a programming language commonly used to add behavior, interactivity, and dynamic functionality to websites.",
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Which HTML tag is commonly used to include JavaScript in a webpage?",
        choices: ["<style>", "<javascript>", "<script>", "<code>"],
        correctAnswer: "<script>",
        explanation:
          "The <script> tag is used to embed or reference JavaScript code in an HTML document.",
      },
      {
        id: 3,
        type: "true-false",
        question: "JavaScript can change HTML content after a webpage has loaded.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "JavaScript can manipulate the DOM to update content, elements, and styles without reloading the page.",
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "What is the purpose of console.log()?",
        choices: [
          "To create a database",
          "To display information in the browser console",
          "To style an HTML element",
          "To declare a variable",
        ],
        correctAnswer: "To display information in the browser console",
        explanation:
          "console.log() is commonly used to print values and messages to the console for testing and debugging.",
      },
      {
        id: 5,
        type: "multiple-choice",
        question: "Which symbol is commonly used to end a JavaScript statement?",
        choices: ["#", ":", ";", "@"],
        correctAnswer: ";",
        explanation:
          "Semicolons can terminate JavaScript statements, although JavaScript also supports automatic semicolon insertion.",
      },
    ],
  },

  {
    id: "variables",
    title: "Variables",
    description: "Explore variable declarations, scope, and reassignment.",
    questions: [
      {
        id: 6,
        type: "multiple-choice",
        question: "Which keyword declares a variable that can be reassigned?",
        choices: ["const", "let", "static", "fixed"],
        correctAnswer: "let",
        explanation:
          "let declares a block-scoped variable whose value can be reassigned.",
      },
      {
        id: 7,
        type: "multiple-choice",
        question: "What happens when you attempt to reassign a const variable?",
        choices: [
          "The variable automatically changes its type",
          "The variable becomes undefined",
          "A TypeError occurs",
          "The value is silently deleted",
        ],
        correctAnswer: "A TypeError occurs",
        explanation:
          "A const binding cannot be reassigned after initialization. Attempting to do so causes a TypeError.",
      },
      {
        id: 8,
        type: "true-false",
        question: "Variables declared using let are block-scoped.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "let variables are limited to the block in which they are declared.",
      },
      {
        id: 9,
        type: "multiple-choice",
        question: "What is the output of the following code?\n\nlet age = 20;\nage = 21;\nconsole.log(age);",
        choices: ["20", "21", "undefined", "Error"],
        correctAnswer: "21",
        explanation:
          "The variable age is reassigned from 20 to 21, so the console prints 21.",
      },
      {
        id: 10,
        type: "multiple-choice",
        question: "Which declaration is generally preferred when a variable's value will not be reassigned?",
        choices: ["var", "let", "const", "new"],
        correctAnswer: "const",
        explanation:
          "const is generally preferred when reassignment is unnecessary because it prevents accidental reassignment.",
      },
    ],
  },

  {
    id: "data-types",
    title: "Data Types",
    description: "Identify primitive types, values, and type behavior.",
    questions: [
      {
        id: 11,
        type: "multiple-choice",
        question: "Which of the following is a primitive data type in JavaScript?",
        choices: ["Array", "Object", "Boolean", "Function"],
        correctAnswer: "Boolean",
        explanation:
          "Boolean is a primitive data type that represents true or false.",
      },
      {
        id: 12,
        type: "multiple-choice",
        question: "What is the result of typeof 'Hello'?",
        choices: ["text", "string", "char", "object"],
        correctAnswer: "string",
        explanation:
          "The typeof operator returns 'string' for string values.",
      },
      {
        id: 13,
        type: "true-false",
        question: "NaN stands for Not a Number.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "NaN represents a value that is not a valid number, although its typeof result is still 'number'.",
      },
      {
        id: 14,
        type: "multiple-choice",
        question: "What is the result of typeof null?",
        choices: ["null", "undefined", "object", "boolean"],
        correctAnswer: "object",
        explanation:
          "typeof null returns 'object'. This is a longstanding JavaScript behavior and is considered a historical quirk.",
      },
      {
        id: 15,
        type: "multiple-choice",
        question: "Which value represents the absence of an assigned value?",
        choices: ["false", "0", "undefined", "NaN"],
        correctAnswer: "undefined",
        explanation:
          "undefined commonly represents a variable that has been declared but has not been assigned a value.",
      },
    ],
  },

  {
    id: "object-types",
    title: "Types of Objects",
    description: "Practice working with objects and object properties.",
    questions: [
      {
        id: 16,
        type: "multiple-choice",
        question: "How do you access the name property of this object?\n\nconst person = { name: 'Alex' };",
        choices: [
          "person-name",
          "person.name",
          "person(name)",
          "person->name",
        ],
        correctAnswer: "person.name",
        explanation:
          "Dot notation accesses an object property using the object name followed by a dot and the property name.",
      },
      {
        id: 17,
        type: "multiple-choice",
        question: "What is the output?\n\nconst person = { age: 25 };\nconsole.log(person.age);",
        choices: ["undefined", "25", "age", "Error"],
        correctAnswer: "25",
        explanation:
          "The age property contains 25, which is returned when accessed using person.age.",
      },
      {
        id: 18,
        type: "true-false",
        question: "An object can contain properties and methods.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "Objects can contain properties that store values and methods that store functions.",
      },
      {
        id: 19,
        type: "multiple-choice",
        question: "Which notation is useful when accessing a property using a variable?",
        choices: ["Dot notation only", "Bracket notation", "Comma notation", "Colon notation"],
        correctAnswer: "Bracket notation",
        explanation:
          "Bracket notation can use expressions or variables to determine which property to access.",
      },
      {
        id: 20,
        type: "multiple-choice",
        question: "What does Object.keys() return?",
        choices: [
          "An array of an object's property values",
          "An array of an object's property names",
          "A single property",
          "A new object with no properties",
        ],
        correctAnswer: "An array of an object's property names",
        explanation:
          "Object.keys() returns an array containing the object's own enumerable property names.",
      },
    ],
  },

  {
    id: "array-types",
    title: "Array Types",
    description: "Learn how to access, modify, and manipulate arrays.",
    questions: [
      {
        id: 21,
        type: "multiple-choice",
        question: "What is the index of the first element in a JavaScript array?",
        choices: ["1", "-1", "0", "2"],
        correctAnswer: "0",
        explanation:
          "JavaScript arrays use zero-based indexing, meaning the first element is located at index 0.",
      },
      {
        id: 22,
        type: "multiple-choice",
        question: "What is the output?\n\nconst fruits = ['Apple', 'Banana'];\nconsole.log(fruits.length);",
        choices: ["1", "2", "3", "undefined"],
        correctAnswer: "2",
        explanation:
          "The length property returns the number of elements in the array. There are two elements.",
      },
      {
        id: 23,
        type: "true-false",
        question: "The push() method adds an element to the end of an array.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "push() adds one or more elements to the end of an array and returns the new length.",
      },
      {
        id: 24,
        type: "multiple-choice",
        question: "Which method removes the last element from an array?",
        choices: ["shift()", "pop()", "spliceFirst()", "remove()"],
        correctAnswer: "pop()",
        explanation:
          "pop() removes and returns the last element of an array.",
      },
      {
        id: 25,
        type: "multiple-choice",
        question: "What does map() commonly do?",
        choices: [
          "Deletes every array element",
          "Creates a new array by transforming elements",
          "Sorts an array permanently",
          "Returns only the last element",
        ],
        correctAnswer: "Creates a new array by transforming elements",
        explanation:
          "map() applies a callback to each element and returns a new array containing the results.",
      },
    ],
  },

  {
    id: "function-types",
    title: "Function Types",
    description: "Understand function declarations, expressions, and callbacks.",
    questions: [
      {
        id: 26,
        type: "multiple-choice",
        question: "Which keyword is used in a traditional function declaration?",
        choices: ["method", "func", "function", "define"],
        correctAnswer: "function",
        explanation:
          "The function keyword is used to declare traditional JavaScript functions.",
      },
      {
        id: 27,
        type: "multiple-choice",
        question: "What is the purpose of the return statement?",
        choices: [
          "To print a value automatically",
          "To send a value back from a function",
          "To declare a variable",
          "To repeat a function",
        ],
        correctAnswer: "To send a value back from a function",
        explanation:
          "return ends function execution and optionally sends a value back to the caller.",
      },
      {
        id: 28,
        type: "true-false",
        question: "Arrow functions can be written using the => syntax.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "Arrow functions use the arrow syntax => to define a function expression.",
      },
      {
        id: 29,
        type: "multiple-choice",
        question: "What is the output?\n\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
        choices: ["34", "7", "undefined", "Error"],
        correctAnswer: "7",
        explanation:
          "The function adds 3 and 4 and returns 7.",
      },
      {
        id: 30,
        type: "multiple-choice",
        question: "What is a callback function?",
        choices: [
          "A function passed to another function",
          "A function that cannot return a value",
          "A function used only in HTML",
          "A variable containing a number",
        ],
        correctAnswer: "A function passed to another function",
        explanation:
          "A callback is a function passed as an argument to another function so it can be invoked during that function's execution.",
      },
    ],
  },

  {
    id: "factory-patterns",
    title: "Factory Patterns",
    description: "Explore factory functions and reusable object creation.",
    questions: [
      {
        id: 31,
        type: "multiple-choice",
        question: "What is the primary purpose of a factory function?",
        choices: [
          "To automatically style webpages",
          "To create and return objects",
          "To delete objects",
          "To replace all classes",
        ],
        correctAnswer: "To create and return objects",
        explanation:
          "Factory functions are functions designed to create and return objects, often with reusable structure and behavior.",
      },
      {
        id: 32,
        type: "multiple-choice",
        question: "Which is an example of a factory function?",
        choices: [
          "function createUser() { return { name: 'Alex' }; }",
          "const user = 10;",
          "console.log('User');",
          "if (user) {}",
        ],
        correctAnswer: "function createUser() { return { name: 'Alex' }; }",
        explanation:
          "The createUser function returns a newly created object, making it a simple factory function.",
      },
      {
        id: 33,
        type: "true-false",
        question: "Factory functions can create multiple objects with similar structures.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "A factory function can be called repeatedly to create objects with similar properties and behavior.",
      },
      {
        id: 34,
        type: "multiple-choice",
        question: "What is the advantage of using a factory function?",
        choices: [
          "It prevents all JavaScript errors",
          "It provides reusable object creation logic",
          "It automatically creates HTML",
          "It removes the need for variables",
        ],
        correctAnswer: "It provides reusable object creation logic",
        explanation:
          "Factory functions help organize and reuse the logic used to create objects.",
      },
      {
        id: 35,
        type: "multiple-choice",
        question: "What will this function return?\n\nfunction createCar() {\n  return { brand: 'Toyota' };\n}",
        choices: [
          "A string",
          "A number",
          "An object",
          "undefined",
        ],
        correctAnswer: "An object",
        explanation:
          "The function explicitly returns an object containing the brand property.",
      },
    ],
  },

  {
    id: "singleton",
    title: "Singleton Patterns",
    description: "Understand the Singleton pattern and shared instances.",
    questions: [
      {
        id: 36,
        type: "multiple-choice",
        question: "What is the main purpose of the Singleton pattern?",
        choices: [
          "Create unlimited objects",
          "Ensure a single shared instance",
          "Automatically create arrays",
          "Prevent functions from executing",
        ],
        correctAnswer: "Ensure a single shared instance",
        explanation:
          "The Singleton pattern is intended to provide one shared instance of a particular object or service.",
      },
      {
        id: 37,
        type: "true-false",
        question: "A Singleton pattern is designed to provide a shared instance rather than creating independent instances each time.",
        choices: ["True", "False"],
        correctAnswer: "True",
        explanation:
          "The Singleton pattern centralizes access to a single instance.",
      },
      {
        id: 38,
        type: "multiple-choice",
        question: "Which situation might benefit from a Singleton pattern?",
        choices: [
          "Managing a shared application configuration",
          "Creating a separate object for every button",
          "Displaying every array element",
          "Changing CSS colors",
        ],
        correctAnswer: "Managing a shared application configuration",
        explanation:
          "A shared configuration service may benefit from a centralized instance that is reused throughout an application.",
      },
      {
        id: 39,
        type: "multiple-choice",
        question: "What is a potential disadvantage of overusing the Singleton pattern?",
        choices: [
          "It makes every variable primitive",
          "It can introduce global state and tighter coupling",
          "It prevents arrays from working",
          "It automatically slows every loop",
        ],
        correctAnswer: "It can introduce global state and tighter coupling",
        explanation:
          "Overusing Singleton can make code harder to test and can introduce shared state and dependencies.",
      },
      {
        id: 40,
        type: "multiple-choice",
        question: "In a Singleton implementation, what is typically returned after the instance has already been created?",
        choices: [
          "A completely new instance",
          "The existing instance",
          "An undefined value",
          "A random object",
        ],
        correctAnswer: "The existing instance",
        explanation:
          "A Singleton typically returns the already-created instance instead of constructing another one.",
      },
    ],
  },
];
