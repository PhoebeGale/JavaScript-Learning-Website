
export type LessonSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type Lesson = {
  title: string
  category: string
  description: string
  sections: LessonSection[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const lessons: Record<string, Lesson> = {
  Introduction: {
    title: 'Introduction to JavaScript',
    category: 'JavaScript Basics',
    description:
      'Start learning JavaScript, understand what it does, and write your first lines of code.',

    sections: [
      {
        heading: 'What will you learn?',
        paragraphs: [
          'In this lesson, you will learn what JavaScript is, why it is useful, and how it contributes to an interactive website. You will also run a simple JavaScript example and learn how to read its output.',
        ],
        bullets: [
          'Understand the purpose of JavaScript.',
          'Distinguish HTML, CSS, and JavaScript.',
          'Recognize a basic JavaScript statement.',
          'Display a message using console.log().',
        ],
      },
      {
        heading: 'What is JavaScript?',
        paragraphs: [
          'JavaScript is a programming language used to add behavior and interactivity to applications. On a website, it can respond to user actions, change displayed content, validate form input, update information, and control interactive features.',
          'For example, imagine a login page. HTML provides the input fields and button, CSS controls their appearance, and JavaScript can check whether the required fields have been filled in before the form is submitted.',
          'JavaScript is not limited to websites. It can also run outside the browser, such as on a server through Node.js.',
        ],
      },
      {
        heading: 'HTML, CSS, and JavaScript',
        paragraphs: [
          'These three technologies often work together when building a website. Each has a different responsibility, but they can interact to create a complete user experience.',
        ],
        bullets: [
          'HTML — defines the structure and content, such as headings, paragraphs, images, and buttons.',
          'CSS — controls presentation, including colors, fonts, spacing, and layout.',
          'JavaScript — adds behavior, such as responding to clicks, changing content, and checking user input.',
        ],
      },
      {
        heading: 'Where does JavaScript run?',
        paragraphs: [
          'JavaScript can run in a web browser, where it can interact with a webpage, and in other environments such as Node.js. The environment provides additional features that JavaScript programs can use.',
          'A browser includes a developer console where you can test JavaScript and inspect messages or errors. In this course, console.log() will help you observe what your examples produce.',
        ],
      },
      {
        heading: 'Your first JavaScript statement',
        paragraphs: [
          'A statement is an instruction that JavaScript can execute. In the example below, the program stores a message in a variable and then asks the console to display that message.',
          'Do not worry if const or variables are new to you. We will study variables in detail in the next section of the course.',
        ],
      },
    ],

    code: `const message = "Hello, world!";
console.log(message);`,

    output: `Hello, world!`,

    explanation: [
      'const message = "Hello, world!"; declares a variable named message and assigns a text value to it. Text enclosed in quotation marks is called a string.',
      'The equals sign (=) assigns the value on the right to the variable on the left. Here, message stores the string "Hello, world!".',
      'console.log(message) calls the log() method of the console object to display the value stored in message.',
      'The semicolon (;) marks the end of the statement. JavaScript can automatically insert semicolons in many situations, but using them consistently can make code easier to read.',
    ],

    practice:
      'Change the message to "I am learning JavaScript!" and predict the output before running the code.',
  },

  'What is JavaScript?': {
    title: 'What is JavaScript?',
    category: 'JavaScript Basics',
    description:
      'Explore what JavaScript can do, how it interacts with webpages, and where it fits into application development.',

    sections: [
      {
        heading: 'Understanding JavaScript',
        paragraphs: [
          'JavaScript is a high-level programming language that allows developers to describe operations a computer should perform. It supports values, variables, operators, conditions, loops, functions, objects, and many other language features.',
          'In web development, JavaScript is especially useful when a page needs to respond to what a visitor does rather than simply display fixed content.',
        ],
      },
      {
        heading: 'What can JavaScript do?',
        bullets: [
          'Respond to events, such as button clicks and keyboard input.',
          'Update text, images, and other webpage content without requiring a full page reload.',
          'Validate form fields and provide feedback to users.',
          'Create interactive menus, tabs, animations, and other interface features.',
          'Send and receive data from web services.',
          'Build server-side applications and other software using suitable JavaScript environments.',
        ],
      },
      {
        heading: 'JavaScript and the webpage',
        paragraphs: [
          'In the browser, JavaScript can interact with the Document Object Model (DOM). The DOM represents the structure of a webpage as objects that scripts can access and modify.',
          'For example, JavaScript can select a paragraph in a webpage and change its text when a visitor clicks a button. This is how a page can update its content in response to an action.',
          'JavaScript does not automatically control every part of a webpage. What it can access depends on the environment, browser permissions, and the APIs available to it.',
        ],
      },
      {
        heading: 'JavaScript is not Java',
        paragraphs: [
          'Despite their similar names, JavaScript and Java are separate programming languages. They have different language designs, execution environments, and common uses. Learning one does not mean you are learning the other.',
        ],
      },
      {
        heading: 'A first example',
        paragraphs: [
          'The following program joins two pieces of text and displays the result. It demonstrates how JavaScript can combine values to create a message.',
        ],
      },
    ],

    code: `const learner = "Alex";
const message = "Welcome, " + learner + "!";
console.log(message);`,

    output: `Welcome, Alex!`,

    explanation: [
      'The first statement creates a variable named learner and stores the string "Alex".',
      'The second statement uses the + operator to join strings together. The value of learner is included between the two text strings.',
      'The completed message is assigned to the variable message.',
      'console.log(message) displays the final string in the console.',
      'Try changing "Alex" to another name. The output will change because the program uses the value stored in learner.',
    ],

    practice:
      'Change the learner name and the welcome message. Then add another variable to store a course name and include it in the message.',
  },

  'Basic Syntax and Comments': {
    title: 'Basic Syntax and Comments',
    category: 'JavaScript Basics',
    description:
      'Learn the basic rules for writing readable JavaScript, including statements, capitalization, whitespace, and comments.',

    sections: [
      {
        heading: 'What is syntax?',
        paragraphs: [
          'Syntax refers to the rules that determine how code must be written so that the JavaScript engine can parse it. If code contains invalid syntax, the engine may report a syntax error instead of executing the program.',
          'As you learn more JavaScript, you will encounter different syntax rules for declaring variables, creating functions, defining objects, writing conditions, and more.',
        ],
      },
      {
        heading: 'Statements and expressions',
        paragraphs: [
          'A statement represents an instruction in a program. For example, a variable declaration is a statement that introduces a variable.',
          'An expression is code that produces a value. A string such as "Keep learning!" is an expression, and an operation such as 2 + 3 produces the value 5.',
          'Expressions are often used inside statements. Understanding the difference will help you read more complex programs later.',
        ],
      },
      {
        heading: 'Case sensitivity',
        paragraphs: [
          'JavaScript is case-sensitive, which means uppercase and lowercase letters are treated differently in names. For example, message, Message, and MESSAGE are three different identifiers.',
          'This also applies to built-in names and keywords. Writing Console.log() instead of console.log() will not refer to the same identifier.',
        ],
      },
      {
        heading: 'Whitespace and semicolons',
        paragraphs: [
          'Spaces, indentation, and line breaks can make code easier to read. JavaScript generally allows whitespace between tokens when it does not change the meaning of the program.',
          'Semicolons can mark the end of statements. JavaScript has automatic semicolon insertion rules, so some statements work without a semicolon. For consistency and clarity, this course will generally include semicolons in its examples.',
          'Indentation is especially important for readability when writing functions, conditions, loops, and nested structures.',
        ],
      },
      {
        heading: 'Writing comments',
        paragraphs: [
          'Comments are notes written inside source code for people reading or maintaining the program. JavaScript ignores comments during normal execution, so comments do not directly produce program output.',
          'Use comments to explain the purpose of a section, clarify a decision, or leave a useful reminder. Avoid adding comments that simply repeat what an obvious line of code already says.',
        ],
        bullets: [
          'Single-line comment: starts with // and continues to the end of the line.',
          'Block comment: starts with /* and ends with */. It can span multiple lines.',
        ],
      },
    ],

    code: `// Display a friendly message
const greeting = "Keep learning!";

/*
  The next statement displays
  the value stored in greeting.
*/
console.log(greeting);`,

    output: `Keep learning!`,

    explanation: [
      'The // symbols begin a single-line comment. Everything after them on that line is treated as a comment.',
      'The const declaration creates a variable named greeting and assigns it a string value.',
      'The text between /* and */ is a block comment. It can extend across multiple lines.',
      'console.log(greeting) displays the value stored in the variable. Neither comment appears in the output.',
      'JavaScript distinguishes between uppercase and lowercase letters, so greeting and Greeting would refer to different identifiers.',
    ],

    practice:
      'Add a single-line comment explaining the program. Then change the greeting text and add a second console.log() statement with a different message.',
  },
}
