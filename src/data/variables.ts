
export type VariableSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type VariableLesson = {
  title: string
  description: string
  sections: VariableSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const variablesIntroduction = {
  title: 'Variables in JavaScript',
  category: 'Variables',
  description:
    'Learn how to store, access, and update information in a JavaScript program using variables.',
  sections: [
    {
      heading: 'What is a variable?',
      paragraphs: [
        'A variable is a named reference used to work with a value in a program. Instead of writing the same value repeatedly, you can store it under a name and use that name wherever the value is needed.',
        'For example, a shopping application might store a product name, its price, and the quantity selected by a customer. A program can then use those values to calculate a total.',
        'In JavaScript, variables are declared using let, const, or var. These keywords have different rules, so choosing the right one helps prevent bugs and makes your code easier to understand.',
      ],
    },
    {
      heading: 'Declaring and initializing variables',
      paragraphs: [
        'Declaring a variable means introducing its name. Initializing a variable means giving it its initial value. These operations can happen in the same statement or, when using let or var, in separate statements.',
      ],
      bullets: [
        'Declaration: let score;',
        'Initialization: score = 10;',
        'Declaration and initialization: let score = 10;',
        'Reassignment: score = 15;',
      ],
    },
    {
      heading: 'Choosing between let, const, and var',
      paragraphs: [
        'Modern JavaScript code generally uses const when a variable will not be reassigned and let when its binding needs to be reassigned. var is an older declaration keyword that you will still encounter in existing code.',
        'The main differences involve reassignment, scope, and redeclaration. Understanding these differences will help you choose the appropriate declaration for each situation.',
      ],
    },
  ],
}

export const variableLessons: Record<string, VariableLesson> = {
  let: {
    title: 'The let Keyword',
    description:
      'Learn how to declare variables whose assigned values may need to change while a program runs.',

    sections: [
      {
        heading: 'What is let?',
        paragraphs: [
          'The let keyword declares a block-scoped variable. Its value can be reassigned after declaration, which makes it useful when information changes during program execution.',
          'For example, a game may use a variable to track a player’s score. Every time the player earns points, the program can update that score.',
        ],
      },
      {
        heading: 'Syntax',
        paragraphs: [
          'Use the let keyword followed by a variable name. You can assign an initial value using the assignment operator (=).',
        ],
        bullets: [
          'let score; — declares a variable without an initial value.',
          'let score = 0; — declares and initializes the variable.',
          'score = 10; — assigns a new value to an existing variable.',
        ],
      },
      {
        heading: 'Reassigning a value',
        paragraphs: [
          'After a let variable has been declared, you can assign it a different value. The latest assigned value is the one used by subsequent expressions that read that variable.',
          'You do not need to write let again when reassigning an already declared variable in the same scope.',
        ],
      },
      {
        heading: 'Block scope',
        paragraphs: [
          'A block is a group of statements enclosed in curly braces. A variable declared with let inside a block is only accessible within that block and its nested scopes.',
          'This helps prevent a temporary variable used inside a condition or loop from being accessed accidentally outside that block.',
        ],
      },
      {
        heading: 'When should you use let?',
        bullets: [
          'Counters that increase or decrease.',
          'Scores, quantities, or totals that change.',
          'Values that depend on conditions or user input.',
          'Variables that need to be updated during a loop.',
        ],
      },
    ],

    code: `let score = 10;
console.log(score);

score = 15;
console.log(score);

score = score + 5;
console.log(score);`,

    output: `10
15
20`,

    explanation: [
      'let score = 10; declares score and initializes it to 10.',
      'The first console.log(score) displays the current value, which is 10.',
      'score = 15; reassigns the existing variable. The second console.log(score) displays 15.',
      'score = score + 5; calculates the current value plus 5 and stores the result back in score.',
      'The final console.log(score) displays 20 because the variable now contains the updated value.',
    ],

    practice:
      'Create a variable named lives with an initial value of 3. Display it, subtract 1, and display it again. Predict both outputs before checking your code.',
  },

  const: {
    title: 'The const Keyword',
    description:
      'Learn how const declares a variable binding that cannot be reassigned.',

    sections: [
      {
        heading: 'What is const?',
        paragraphs: [
          'The const keyword declares a block-scoped variable that must be initialized when it is declared. Unlike let, a const binding cannot be reassigned to another value.',
          'It is useful for values that your program does not need to reassign, such as a tax rate, a fixed configuration value, or a reference to an object that should remain assigned to the same variable.',
        ],
      },
      {
        heading: 'Syntax',
        paragraphs: [
          'Declare a const variable and provide its initial value in the same statement.',
        ],
        bullets: [
          'const courseName = "JavaScript";',
          'const passingScore = 75;',
          'const isPublished = true;',
        ],
      },
      {
        heading: 'Why must const be initialized?',
        paragraphs: [
          'A const declaration requires an initial value because the binding cannot later be reassigned. Writing const score; without an initializer produces a syntax error.',
          'If you need to declare a variable first and assign its value later, use let instead.',
        ],
      },
      {
        heading: 'Can a const value change?',
        paragraphs: [
          'The const keyword prevents reassignment of the variable binding; it does not automatically make an object or array immutable.',
          'If a const variable refers to an object, you can still modify the object’s properties. If it refers to an array, you can still change the array’s contents using operations such as push(). You simply cannot reassign that variable to a different object or array.',
        ],
      },
      {
        heading: 'When should you use const?',
        bullets: [
          'When a variable does not need to be reassigned.',
          'When storing a value that should remain associated with the same variable.',
          'When declaring references to objects or arrays that may still have changing contents.',
        ],
      },
    ],

    code: `const courseName = "JavaScript";
const passingScore = 75;

console.log(courseName);
console.log(passingScore);

// This would cause an error:
// courseName = "Python";`,

    output: `JavaScript
75`,

    explanation: [
      'The first const declaration creates courseName and assigns it the string "JavaScript".',
      'The second const declaration creates passingScore and assigns it the number 75.',
      'The two console.log() calls display the values of those variables.',
      'The commented-out reassignment would cause an error if executed because courseName was declared with const.',
      'The // symbols make the last line a comment, so JavaScript does not execute that attempted reassignment.',
    ],

    practice:
      'Declare a const variable named favoriteLanguage and assign it a programming language. Display the value. Then uncomment a reassignment to observe why const does not allow it.',
  },

  var: {
    title: 'The var Keyword',
    description:
      'Understand the older variable declaration keyword and why its scope rules differ from let and const.',

    sections: [
      {
        heading: 'What is var?',
        paragraphs: [
          'The var keyword declares a variable using older JavaScript scoping rules. It can be reassigned and redeclared within the same scope.',
          'You may see var in older tutorials, existing projects, and legacy code. Learning how it behaves helps you understand and maintain that code, even though let and const are generally preferred for modern JavaScript.',
        ],
      },
      {
        heading: 'Syntax',
        paragraphs: [
          'The basic syntax resembles let: write var, provide a variable name, and optionally assign an initial value.',
        ],
        bullets: [
          'var username; — declares a variable.',
          'var username = "Alex"; — declares and initializes it.',
          'username = "Sam"; — reassigns its value.',
        ],
      },
      {
        heading: 'Function scope and block scope',
        paragraphs: [
          'A var variable is function-scoped, or globally scoped when declared at the top level of a classic script. It is not limited to an ordinary block created by an if statement or a loop.',
          'This means a var variable declared inside an if block can still be accessible after that block finishes, provided it remains within the same function or global scope.',
          'By contrast, let and const are block-scoped. This difference can lead to unexpected behavior when var is used inside loops or nested blocks.',
        ],
      },
      {
        heading: 'Redeclaring a variable',
        paragraphs: [
          'In the same scope, var allows a variable to be declared again with the same name. This can make it easier to overwrite an existing variable unintentionally.',
          'With let and const, declaring the same name again in the same scope generally causes a syntax error. These restrictions help catch certain mistakes earlier.',
        ],
      },
      {
        heading: 'Hoisting and initialization',
        paragraphs: [
          'Declarations using var are processed before the code executes. A var variable can be referenced before its declaration line is reached, but its value is undefined until its assignment executes.',
          'This behavior is one reason it is usually clearer to declare variables before using them. The behavior of let and const is different: accessing them before initialization results in a ReferenceError.',
        ],
      },
      {
        heading: 'When will you encounter var?',
        bullets: [
          'Older JavaScript projects and tutorials.',
          'Code that uses function-scoped variables.',
          'Examples demonstrating the differences between declaration keywords.',
        ],
      },
    ],

    code: `console.log(message);

var message = "Hello!";
console.log(message);

if (true) {
  var status = "Available";
}

console.log(status);`,

    output: `undefined
Hello!
Available`,

    explanation: [
      'The first console.log(message) displays undefined. The var declaration is processed earlier, but the assignment has not run yet.',
      'The statement var message = "Hello!"; assigns the string "Hello!" to message.',
      'The second console.log(message) displays Hello!.',
      'The if block assigns "Available" to the variable status.',
      'The final console.log(status) works outside the if block because var is not limited to that block.',
    ],

    practice:
      'Try rewriting the last example using let instead of var. Observe what happens when status is accessed outside the if block, and explain why the result differs.',
  },
}
