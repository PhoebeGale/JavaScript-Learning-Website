
export type FunctionTypeSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type FunctionTypeLesson = {
  title: string
  description: string
  sections: FunctionTypeSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const functionTypesIntroduction = {
  title: 'Function Types in JavaScript',
  category: 'Function Types',
  description:
    'Explore different ways to create, call, and organize functions in JavaScript.',
  sections: [
    {
      heading: 'What is a function?',
      paragraphs: [
        'A function is a reusable block of code designed to perform a particular task. It can accept inputs, execute instructions, and return a result.',
        'Functions help organize code, reduce repetition, and make programs easier to understand and maintain.',
      ],
    },
    {
      heading: 'Why are there different function types?',
      paragraphs: [
        'JavaScript supports different function styles for different situations. Some are useful for reusable tasks, while others handle callbacks, asynchronous operations, object behavior, or repeated calculations.',
      ],
      bullets: [
        'Reusable code — define a task once and call it whenever needed.',
        'Parameters and return values — pass information into functions and receive results.',
        'Callbacks and asynchronous tasks — control when certain operations run.',
        'Objects and reusable structures — organize behavior into methods, constructors, and factories.',
      ],
    },
  ],
}

export const functionTypeLessons: Record<string, FunctionTypeLesson> = {
  'Function Declaration': {
    title: 'Function Declaration',
    description:
      'Learn how to define a named function using the function keyword.',
    sections: [
      {
        heading: 'What is a function declaration?',
        paragraphs: [
          'A function declaration defines a named function that can be called by its name. Function declarations are hoisted, so they can generally be called before their declaration in the same scope.',
        ],
      },
      {
        heading: 'When should you use it?',
        paragraphs: [
          'Use a function declaration when you want a clearly named, reusable block of code.',
        ],
      },
    ],
    code: `function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Phoebe"));`,
    output: 'Hello, Phoebe!',
    explanation: [
      'The function keyword declares a function named greet.',
      'The name parameter receives the value passed when the function is called.',
      'The return statement creates the greeting string.',
      'console.log() displays the returned result.',
    ],
    practice:
      'Create a function named welcome that accepts a name and returns a welcome message. Call it with your own name.',
  },

  'Function Expression': {
    title: 'Function Expression',
    description:
      'Learn how to store a function in a variable and use that variable to call it.',
    sections: [
      {
        heading: 'What is a function expression?',
        paragraphs: [
          'A function expression creates a function and assigns it to a variable. Unlike a function declaration, a function expression assigned to a const or let variable cannot be called before that variable is initialized.',
        ],
      },
      {
        heading: 'When should you use it?',
        paragraphs: [
          'Use a function expression when you want to assign a function to a variable or pass it around as a value.',
        ],
      },
    ],
    code: `const add = function(a, b) {
  return a + b;
};

console.log(add(5, 3));`,
    output: '8',
    explanation: [
      'The function expression defines a function that accepts a and b.',
      'The function is assigned to the variable add.',
      'Calling add(5, 3) passes 5 and 3 into the function.',
      'The function returns their sum, which is displayed.',
    ],
    practice:
      'Create a function expression named multiply that multiplies two numbers. Call it with 4 and 6.',
  },

  'Arrow Function': {
    title: 'Arrow Function',
    description:
      'Learn a shorter syntax for writing functions using the arrow operator.',
    sections: [
      {
        heading: 'What is an arrow function?',
        paragraphs: [
          'An arrow function uses the => syntax. It can make function expressions more concise and does not have its own this value.',
        ],
      },
      {
        heading: 'When should you use it?',
        paragraphs: [
          'Arrow functions are commonly used for callbacks, array methods, and short functions. They are not suitable for every situation, such as methods that need their own this value.',
        ],
      },
    ],
    code: `const square = (number) => {
  return number * number;
};

console.log(square(4));`,
    output: '16',
    explanation: [
      'The const keyword assigns the arrow function to square.',
      'The number parameter receives the input value.',
      'The function multiplies the number by itself.',
      'Calling square(4) returns 16.',
    ],
    practice:
      'Create an arrow function named subtract that returns the difference between two numbers.',
  },

  'Anonymous Function': {
    title: 'Anonymous Function',
    description:
      'Understand functions that do not have their own declared name.',
    sections: [
      {
        heading: 'What is an anonymous function?',
        paragraphs: [
          'An anonymous function is a function expression without a name. It can be assigned to a variable or used directly where a function is needed.',
        ],
      },
      {
        heading: 'Where is it commonly used?',
        paragraphs: [
          'Anonymous functions are often used as callbacks or as function expressions assigned to variables.',
        ],
      },
    ],
    code: `setTimeout(function() {
  console.log("Time is up!");
}, 1000);`,
    output: 'Time is up! (after approximately 1 second)',
    explanation: [
      'setTimeout() schedules a callback to run after a delay.',
      'The callback is an anonymous function because it has no declared name.',
      'The delay is set to 1000 milliseconds, or approximately one second.',
      'When the callback runs, it displays the message.',
    ],
    practice:
      'Use setTimeout() with an anonymous function to display "Practice complete!" after two seconds.',
  },

  'Callback Function': {
    title: 'Callback Function',
    description:
      'Learn how to pass a function into another function so it can be called later.',
    sections: [
      {
        heading: 'What is a callback function?',
        paragraphs: [
          'A callback is a function passed as an argument to another function. The receiving function decides when to call it.',
        ],
      },
      {
        heading: 'Why are callbacks useful?',
        paragraphs: [
          'Callbacks are used for event handling, array operations, timers, and asynchronous tasks.',
        ],
      },
    ],
    code: `function processName(name, callback) {
  callback(name);
}

processName("Phoebe", function(name) {
  console.log("Hello, " + name);
});`,
    output: 'Hello, Phoebe',
    explanation: [
      'processName accepts a name and a callback function.',
      'The callback parameter receives the function passed into processName.',
      'callback(name) invokes that function with the supplied name.',
      'The callback displays the greeting.',
    ],
    practice:
      'Create a function named calculate that accepts two numbers and a callback. Use the callback to display their sum.',
  },

  'Higher-Order Function': {
    title: 'Higher-Order Function',
    description:
      'Understand functions that accept other functions or return functions.',
    sections: [
      {
        heading: 'What is a higher-order function?',
        paragraphs: [
          'A higher-order function accepts one or more functions as arguments, returns a function, or does both.',
        ],
      },
      {
        heading: 'Common examples',
        bullets: [
          'map() transforms each element in an array.',
          'filter() selects elements that satisfy a condition.',
          'reduce() combines array elements into a single result.',
        ],
      },
    ],
    code: `const numbers = [1, 2, 3, 4];

const doubled = numbers.map(function(number) {
  return number * 2;
});

console.log(doubled);`,
    output: '[2, 4, 6, 8]',
    explanation: [
      'The numbers array stores four numeric values.',
      'map() accepts a callback function as an argument.',
      'The callback multiplies each element by two.',
      'map() returns a new array containing the transformed values.',
    ],
    practice:
      'Use filter() with a callback to create a new array containing only numbers greater than 5.',
  },

  'Default Parameter Function': {
    title: 'Default Parameter Function',
    description:
      'Learn how to provide default values for function parameters.',
    sections: [
      {
        heading: 'What is a default parameter?',
        paragraphs: [
          'A default parameter provides a value that is used when an argument is omitted or explicitly passed as undefined.',
        ],
      },
      {
        heading: 'Why use default parameters?',
        paragraphs: [
          'They allow functions to work with optional inputs without requiring separate checks for every missing argument.',
        ],
      },
    ],
    code: `function greet(name = "Guest") {
  return "Welcome, " + name + "!";
}

console.log(greet());
console.log(greet("Phoebe"));`,
    output: `Welcome, Guest!
Welcome, Phoebe!`,
    explanation: [
      'The name parameter has a default value of Guest.',
      'Calling greet() without an argument uses the default value.',
      'Passing Phoebe replaces the default value.',
      'Both calls return a greeting string.',
    ],
    practice:
      'Create a function named orderFood with a default parameter of "Rice". Display the result when called with and without an argument.',
  },

  'Rest Parameter Function': {
    title: 'Rest Parameter Function',
    description:
      'Learn how to collect multiple arguments into a single array parameter.',
    sections: [
      {
        heading: 'What is a rest parameter?',
        paragraphs: [
          'A rest parameter uses three dots (...) before a parameter name. It collects the remaining arguments into an array.',
        ],
      },
      {
        heading: 'Important rule',
        bullets: [
          'A function can have only one rest parameter.',
          'The rest parameter must be the last parameter in the function definition.',
          'The collected arguments can be processed like a normal array.',
        ],
      },
    ],
    code: `function sum(...numbers) {
  return numbers.reduce((total, number) => {
    return total + number;
  }, 0);
}

console.log(sum(1, 2, 3, 4));`,
    output: '10',
    explanation: [
      'The ...numbers parameter collects all supplied arguments into an array.',
      'reduce() processes the array and accumulates a running total.',
      'The initial total is 0.',
      'The function returns the sum of all the arguments.',
    ],
    practice:
      'Create a function named findTotal that accepts any number of numeric arguments and returns their total.',
  },

  'IIFE': {
    title: 'Immediately Invoked Function Expression (IIFE)',
    description:
      'Learn how to define and execute a function immediately after creating it.',
    sections: [
      {
        heading: 'What is an IIFE?',
        paragraphs: [
          'An Immediately Invoked Function Expression is a function expression that runs immediately after it is defined.',
        ],
      },
      {
        heading: 'Why use an IIFE?',
        paragraphs: [
          'IIFEs can create a local scope for variables and execute setup code without requiring a separate function call.',
        ],
      },
    ],
    code: `(function() {
  const message = "This function runs immediately.";
  console.log(message);
})();`,
    output: 'This function runs immediately.',
    explanation: [
      'The parentheses around the function make it a function expression.',
      'The final parentheses invoke the function immediately.',
      'The message variable is local to the function.',
      'The function displays the message without needing a separate call.',
    ],
    practice:
      'Write an IIFE that declares a local variable named score with a value of 100 and displays it.',
  },

  'Generator Function': {
    title: 'Generator Function',
    description:
      'Learn how generator functions pause and resume execution using yield.',
    sections: [
      {
        heading: 'What is a generator function?',
        paragraphs: [
          'A generator function is declared using function*. It can pause execution at yield expressions and resume when its iterator is advanced.',
        ],
      },
      {
        heading: 'When should you use it?',
        paragraphs: [
          'Generators are useful for producing a sequence of values over time without having to create the entire sequence at once.',
        ],
      },
    ],
    code: `function* count() {
  yield 1;
  yield 2;
  yield 3;
}

const numbers = count();

console.log(numbers.next().value);
console.log(numbers.next().value);
console.log(numbers.next().value);`,
    output: `1
2
3`,
    explanation: [
      'The function* syntax declares a generator function.',
      'Each yield expression produces a value and pauses execution.',
      'Calling count() creates a generator object without running the body to completion.',
      'Each next() call resumes execution and returns the next yielded value.',
    ],
    practice:
      'Create a generator named colors that yields "Red", "Green", and "Blue". Call next() three times to display each color.',
  },

  'Async Function': {
    title: 'Async Function',
    description:
      'Learn how async functions work with promises and asynchronous operations.',
    sections: [
      {
        heading: 'What is an async function?',
        paragraphs: [
          'An async function is declared with the async keyword and always returns a Promise. The await keyword can be used inside it to wait for a promise to settle.',
        ],
      },
      {
        heading: 'Why use async and await?',
        paragraphs: [
          'They help make asynchronous code easier to read by allowing promise-based operations to be written in a sequential style.',
        ],
      },
    ],
    code: `async function getMessage() {
  return "Hello from an async function!";
}

getMessage().then((message) => {
  console.log(message);
});`,
    output: 'Hello from an async function!',
    explanation: [
      'The async keyword declares getMessage as an async function.',
      'Returning a string from an async function fulfills its returned Promise with that string.',
      'then() registers a callback that runs when the Promise fulfills.',
      'The callback displays the resolved message.',
    ],
    practice:
      'Create an async function named getScore that returns 95. Use then() to display the returned value.',
  },

  'Object Method': {
    title: 'Object Method',
    description:
      'Learn how functions can be defined as properties of objects.',
    sections: [
      {
        heading: 'What is an object method?',
        paragraphs: [
          'An object method is a function stored as a property of an object. Methods can use this to access properties of their owning object when called as methods.',
        ],
      },
      {
        heading: 'When should you use it?',
        paragraphs: [
          'Use object methods to group related behavior with the data it operates on.',
        ],
      },
    ],
    code: `const student = {
  name: "Phoebe",
  introduce() {
    return "My name is " + this.name;
  }
};

console.log(student.introduce());`,
    output: 'My name is Phoebe',
    explanation: [
      'The student object contains a name property and an introduce method.',
      'The introduce() method uses method shorthand syntax.',
      'When called as student.introduce(), this refers to student.',
      'The method returns a message containing the student name.',
    ],
    practice:
      'Create a phone object with a brand property and a describe() method that returns a sentence about the phone.',
  },

  'Constructor Function': {
    title: 'Constructor Function',
    description:
      'Learn how constructor functions create multiple objects with similar properties.',
    sections: [
      {
        heading: 'What is a constructor function?',
        paragraphs: [
          'A constructor function is a regular function commonly used with the new keyword to create objects with a shared structure.',
        ],
      },
      {
        heading: 'Important conventions',
        bullets: [
          'Constructor function names conventionally begin with an uppercase letter.',
          'The new keyword creates a new object and binds this to it.',
          'JavaScript classes are another common way to define object blueprints.',
        ],
      },
    ],
    code: `function Student(name, course) {
  this.name = name;
  this.course = course;
}

const student = new Student("Phoebe", "BSIT");

console.log(student.name);
console.log(student.course);`,
    output: `Phoebe
BSIT`,
    explanation: [
      'Student defines the properties for objects created by the constructor.',
      'The parameters provide values for name and course.',
      'The new keyword creates a new object and calls the constructor with that object as this.',
      'The resulting object stores both properties and is assigned to student.',
    ],
    practice:
      'Create a constructor function named Book that accepts a title and author. Use new to create a book and display its properties.',
  },

  'Recursive Function': {
    title: 'Recursive Function',
    description:
      'Learn how a function can call itself to solve a problem in smaller steps.',
    sections: [
      {
        heading: 'What is recursion?',
        paragraphs: [
          'A recursive function calls itself to solve a problem. It needs a base case that stops the recursive calls to prevent infinite recursion.',
        ],
      },
      {
        heading: 'How recursion works',
        bullets: [
          'Base case — defines when the function should stop.',
          'Recursive case — calls the function again with a smaller or simpler input.',
          'Return values — can combine the results from recursive calls.',
        ],
      },
    ],
    code: `function factorial(number) {
  if (number <= 1) {
    return 1;
  }

  return number * factorial(number - 1);
}

console.log(factorial(5));`,
    output: '120',
    explanation: [
      'factorial() accepts a number as its input.',
      'The base case returns 1 when the number is 1 or less.',
      'Otherwise, the function multiplies the number by the factorial of the previous number.',
      'factorial(5) calculates 5 × 4 × 3 × 2 × 1, producing 120.',
    ],
    practice:
      'Write a recursive function named countdown that displays numbers from a given number down to 1, then stops.',
  },

  'Factory Function': {
    title: 'Factory Function',
    description:
      'Learn how a regular function can create and return new objects.',
    sections: [
      {
        heading: 'What is a factory function?',
        paragraphs: [
          'A factory function is a function that creates and returns an object. Unlike a constructor function, it typically returns the object directly without requiring the new keyword.',
        ],
      },
      {
        heading: 'Why use factory functions?',
        paragraphs: [
          'Factory functions provide a convenient way to create objects with consistent properties and behavior.',
        ],
      },
    ],
    code: `function createStudent(name, course) {
  return {
    name,
    course,
    introduce() {
      return "I am " + this.name;
    }
  };
}

const student = createStudent("Phoebe", "BSIT");

console.log(student.introduce());`,
    output: 'I am Phoebe',
    explanation: [
      'createStudent() accepts a name and course.',
      'The function creates and returns a new object.',
      'The returned object includes properties and an introduce() method.',
      'Calling student.introduce() displays the message for the created student.',
    ],
    practice:
      'Create a factory function named createBook that accepts a title and returns an object containing that title and a method that displays it.',
  },
}
