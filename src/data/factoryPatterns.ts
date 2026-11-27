export const factoryPatternTopics = [
  'Simple Factory',
  'Factory Method',
  'Abstract Factory',
  'Static Factory',
  'Function Factory',
  'Class-Based Factory',
  'Constructor Factory',
  'Factory Function with Switch',
  'Factory Function with If/Else',
  'Factory with Object Mapping',
  'Factory with Dictionary / Lookup Table',
  'Factory with Registration',
  'Factory with Dependency Injection',
  'Factory with Configuration',
  'Factory with Prototype',
  'Factory with Builder Pattern',
  'Factory with Singleton',
  'Factory with Strategy Pattern',
  'Factory with Dependency Injection Container',
  'Factory with Plugin Architecture',
]

export const factoryPatternsIntroduction = {
  title: 'Factory Patterns in JavaScript',
  description:
    'Explore different ways to create and manage objects in JavaScript using Factory Patterns.',
  sections: [
    {
      heading: 'What are Factory Patterns?',
      paragraphs: [
        'Factory Patterns are approaches to creating objects without requiring the code that uses those objects to handle every detail of their creation.',
        'Depending on the approach, object creation can be handled by a function, method, class, configuration, registration system, or another dedicated mechanism.',
      ],
    },
    {
      heading: 'Why Learn Factory Patterns?',
      paragraphs: [
        'As applications grow, object creation can become repetitive or difficult to manage. Factory Patterns help organize object creation and make code easier to maintain, extend, and reuse.',
      ],
      bullets: [
        'Organize object creation.',
        'Reduce repetitive creation logic.',
        'Separate object creation from object usage.',
        'Make applications easier to extend.',
      ],
    },
    {
      heading: 'What You Will Learn',
      paragraphs: [
        'This module explores 20 approaches and patterns related to factory-based object creation in JavaScript, from simple factory functions to more structured creation systems.',
      ],
    },
  ],
}

type FactoryPatternLesson = {
  title: string
  description: string
  sections: {
    heading: string
    paragraphs?: string[]
    bullets?: string[]
  }[]
  code: string
  output: string
  explanation: string[]
  practice: string
}

export const factoryPatternLessons: Record<
  string,
  FactoryPatternLesson
> = {
  'Simple Factory': {
    title: 'Simple Factory',
    description:
      'Learn how a single function can decide which object to create based on the information it receives.',
    sections: [
      {
        heading: 'What is a Simple Factory?',
        paragraphs: [
          'A Simple Factory is a creation approach where one function handles the creation of different types of objects. Instead of creating each object directly, the caller requests an object from the factory.',
          'The factory checks the requested type and returns the appropriate object.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The caller requests a particular type of object.',
          'The factory receives the request.',
          'The factory determines which object should be created.',
          'The factory returns the created object.',
        ],
      },
    ],
    code: `function vehicleFactory(type) {
  switch (type) {
    case "car":
      return { type: "Car", wheels: 4 };

    case "motorcycle":
      return { type: "Motorcycle", wheels: 2 };

    case "truck":
      return { type: "Truck", wheels: 6 };

    default:
      return null;
  }
}

const vehicle = vehicleFactory("car");
console.log(vehicle);`,
    output: `{ type: 'Car', wheels: 4 }`,
    explanation: [
      'vehicleFactory() is the factory function responsible for creating vehicle objects.',
      'The type parameter tells the factory what kind of vehicle is requested.',
      'The switch statement checks the requested type.',
      'Each case returns a different object.',
      'The function call requests a car object from the factory.',
      'The returned object is stored in vehicle and displayed.',
    ],
    practice:
      'Modify the factory to support another vehicle type, such as a bicycle. Decide what properties the new object should contain.',
  },

  'Factory Method': {
    title: 'Factory Method',
    description:
      'Learn how creator objects delegate object creation to specialized methods or subclasses.',
    sections: [
      {
        heading: 'What is the Factory Method Pattern?',
        paragraphs: [
          'Factory Method is a creational design pattern where a creator defines a method for creating objects, but the specific product creation is handled by specialized creator implementations.',
          'This allows the main workflow to use products without directly deciding which concrete product is instantiated.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A creator defines a creation method.',
          'Specific creators implement the method differently.',
          'The main workflow calls the creation method.',
          'The selected creator supplies the appropriate product.',
        ],
      },
    ],
    code: `class Notification {
  send(message) {
    console.log(message);
  }
}

class EmailNotification extends Notification {}

class SMSNotification extends Notification {}

class NotificationCreator {
  createNotification() {
    throw new Error("Creation method must be implemented");
  }

  notify(message) {
    const notification = this.createNotification();
    notification.send(message);
  }
}

class EmailCreator extends NotificationCreator {
  createNotification() {
    return new EmailNotification();
  }
}

class SMSCreator extends NotificationCreator {
  createNotification() {
    return new SMSNotification();
  }
}

const creator = new EmailCreator();
creator.notify("Hello!");`,
    output: `Hello!`,
    explanation: [
      'Notification defines the behavior shared by notification products.',
      'EmailNotification and SMSNotification represent different product implementations.',
      'NotificationCreator defines the creation method and a workflow that uses the created object.',
      'EmailCreator overrides createNotification() to return an EmailNotification.',
      'The notify() method uses the object returned by the creator without knowing its specific type.',
      'The example demonstrates delegation of object creation to a specialized creator.',
    ],
    practice:
      'Create a PushNotification class and a PushCreator that produces it using the same creator structure.',
  },

  'Abstract Factory': {
    title: 'Abstract Factory',
    description:
      'Learn how a factory can create a family of related objects without specifying their concrete implementations.',
    sections: [
      {
        heading: 'What is the Abstract Factory Pattern?',
        paragraphs: [
          'Abstract Factory is a creational design pattern that provides an interface for creating families of related objects. The client uses a factory to obtain related products without directly depending on their specific implementations.',
          'It is especially useful when products must work together, such as components belonging to the same theme or environment.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A factory defines methods for creating related products.',
          'Concrete factories implement those methods for a particular product family.',
          'The client chooses a factory.',
          'The factory creates matching products from its family.',
        ],
      },
    ],
    code: `class LightButton {
  render() {
    return "Light Button";
  }
}

class LightInput {
  render() {
    return "Light Input";
  }
}

class DarkButton {
  render() {
    return "Dark Button";
  }
}

class DarkInput {
  render() {
    return "Dark Input";
  }
}

class LightFactory {
  createButton() {
    return new LightButton();
  }

  createInput() {
    return new LightInput();
  }
}

class DarkFactory {
  createButton() {
    return new DarkButton();
  }

  createInput() {
    return new DarkInput();
  }
}

const factory = new DarkFactory();

console.log(factory.createButton().render());
console.log(factory.createInput().render());`,
    output: `Dark Button
Dark Input`,
    explanation: [
      'LightButton and LightInput are products belonging to the light theme family.',
      'DarkButton and DarkInput are products belonging to the dark theme family.',
      'LightFactory creates light-themed products.',
      'DarkFactory creates dark-themed products.',
      'The client selects a factory rather than constructing each component separately.',
      'The selected factory ensures that the products belong to the same family.',
    ],
    practice:
      'Add a third product family called BlueThemeFactory that creates a BlueButton and BlueInput.',
  },

  'Static Factory': {
    title: 'Static Factory',
    description:
      'Learn how static methods can centralize object creation without requiring a factory instance.',
    sections: [
      {
        heading: 'What is a Static Factory?',
        paragraphs: [
          'A Static Factory is an object-creation technique that uses a static method to return objects. Because the method belongs to the class itself, it can be called without creating an instance of the factory class.',
          'Static factory methods can provide meaningful creation names, validate input, or choose the object to return.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A class defines a static creation method.',
          'The method receives the information needed to create an object.',
          'The method performs the creation logic.',
          'The method returns the created object.',
        ],
      },
    ],
    code: `class User {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }
}

class UserFactory {
  static createAdmin(name) {
    return new User(name, "Admin");
  }

  static createGuest(name) {
    return new User(name, "Guest");
  }
}

const admin = UserFactory.createAdmin("Alex");
console.log(admin);`,
    output: `User { name: 'Alex', role: 'Admin' }`,
    explanation: [
      'User represents the object that will be created.',
      'UserFactory contains static methods for creating different user types.',
      'createAdmin() creates a User with the Admin role.',
      'createGuest() provides another creation option.',
      'The static method is called directly on UserFactory.',
      'No UserFactory instance is required.',
    ],
    practice:
      'Add a static createModerator() method that returns a User with the Moderator role.',
  },

  'Function Factory': {
    title: 'Function Factory',
    description:
      'Learn how a regular function can create and return customized objects.',
    sections: [
      {
        heading: 'What is a Function Factory?',
        paragraphs: [
          'A Function Factory is a function that creates and returns objects. It can accept parameters to customize the objects it produces.',
          'Function factories are useful when several objects share the same structure or behavior but require different values.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The function receives customization values.',
          'The function creates an object.',
          'The function assigns the received values.',
          'The function returns the customized object.',
        ],
      },
    ],
    code: `function createStudent(name, course) {
  return {
    name,
    course,
    introduce() {
      return \`I am \${name} from \${course}.\`;
    }
  };
}

const student = createStudent("Mia", "BSIT");
console.log(student.introduce());`,
    output: `I am Mia from BSIT.`,
    explanation: [
      'createStudent() is a function responsible for creating student objects.',
      'The name and course parameters allow the object to be customized.',
      'The returned object contains properties and a method.',
      'The introduce() method uses the values supplied to the factory.',
      'The function call creates a student without manually writing the object structure again.',
    ],
    practice:
      'Create a createTeacher() function that returns a teacher object with a name, subject, and introduce() method.',
  },

  'Class-Based Factory': {
    title: 'Class-Based Factory',
    description:
      'Learn how a class can centralize object creation and provide a structured way to produce different objects.',
    sections: [
      {
        heading: 'What is a Class-Based Factory?',
        paragraphs: [
          'A Class-Based Factory uses a class to organize object creation. The factory class may contain methods that construct and return objects based on requests or conditions.',
          'This approach is useful when object creation logic needs to be organized within a dedicated class.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A factory class is defined.',
          'The class contains a creation method.',
          'The creation method determines what to construct.',
          'The method returns the resulting object.',
        ],
      },
    ],
    code: `class Account {
  constructor(type, balance) {
    this.type = type;
    this.balance = balance;
  }
}

class AccountFactory {
  createAccount(type) {
    if (type === "savings") {
      return new Account("Savings", 1000);
    }

    if (type === "checking") {
      return new Account("Checking", 500);
    }

    return null;
  }
}

const factory = new AccountFactory();
const account = factory.createAccount("savings");

console.log(account);`,
    output: `Account { type: 'Savings', balance: 1000 }`,
    explanation: [
      'Account defines the structure of an account object.',
      'AccountFactory organizes the account creation logic.',
      'createAccount() accepts the account type.',
      'The method determines which account configuration to return.',
      'The factory returns the selected account object.',
      'The caller uses the returned object without manually constructing it.',
    ],
    practice:
      'Add a factory option that creates a Business account with a different starting balance.',
  },

  'Constructor Factory': {
    title: 'Constructor Factory',
    description:
      'Learn how constructor functions and creation logic can be used together to produce objects.',
    sections: [
      {
        heading: 'What is a Constructor Factory?',
        paragraphs: [
          'A Constructor Factory is an object-creation approach that uses a constructor function or constructor-based mechanism as part of the creation process. The factory controls how the constructor is used and what object is returned.',
          'JavaScript constructor functions are commonly used with the new keyword to initialize objects.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A constructor defines the object structure.',
          'The factory decides which constructor to use.',
          'The factory creates the object with new.',
          'The resulting object is returned to the caller.',
        ],
      },
    ],
    code: `function Laptop(brand, ram) {
  this.brand = brand;
  this.ram = ram;
}

function laptopFactory(type) {
  if (type === "gaming") {
    return new Laptop("Acer", "16GB");
  }

  if (type === "office") {
    return new Laptop("Lenovo", "8GB");
  }

  return null;
}

const laptop = laptopFactory("gaming");
console.log(laptop);`,
    output: `Laptop { brand: 'Acer', ram: '16GB' }`,
    explanation: [
      'Laptop is a constructor function that initializes laptop objects.',
      'The constructor assigns brand and ram values to the new object.',
      'laptopFactory() decides which laptop configuration to create.',
      'The new keyword creates an instance using the Laptop constructor.',
      'The factory returns the resulting laptop.',
    ],
    practice:
      'Add an ultrabook option that creates a laptop with a different brand and RAM configuration.',
  },

  'Factory Function with Switch': {
    title: 'Factory Function with Switch',
    description:
      'Learn how a switch statement can direct a factory function to create different object types.',
    sections: [
      {
        heading: 'What is a Factory Function with Switch?',
        paragraphs: [
          'This approach uses a switch statement inside a factory function to select which object should be created. Each case represents a different creation option.',
          'It is useful when the factory needs to handle several clearly defined choices.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The caller supplies a type.',
          'The switch statement checks the type.',
          'The matching case creates and returns an object.',
          'The default case handles unsupported requests.',
        ],
      },
    ],
    code: `function applianceFactory(type) {
  switch (type) {
    case "fan":
      return { name: "Fan", watts: 50 };

    case "television":
      return { name: "Television", watts: 120 };

    case "refrigerator":
      return { name: "Refrigerator", watts: 300 };

    default:
      return { error: "Unknown appliance" };
  }
}

console.log(applianceFactory("fan"));`,
    output: `{ name: 'Fan', watts: 50 }`,
    explanation: [
      'applianceFactory() accepts the requested appliance type.',
      'The switch statement evaluates the value of type.',
      'The fan case returns a fan object.',
      'Other cases provide alternative object creation options.',
      'The default case handles an unsupported type.',
      'The function returns the object created by the matching case.',
    ],
    practice:
      'Add an air conditioner case with an appropriate name and wattage.',
  },

  'Factory Function with If/Else': {
    title: 'Factory Function with If/Else',
    description:
      'Learn how conditional statements can determine which object a factory function creates.',
    sections: [
      {
        heading: 'What is a Factory Function with If/Else?',
        paragraphs: [
          'This factory technique uses if, else if, and else conditions to decide which object should be created.',
          'It is suitable for creation logic involving conditions, ranges, or multiple checks.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The factory receives a request or condition.',
          'The conditions are evaluated in order.',
          'The matching branch creates the object.',
          'The object is returned to the caller.',
        ],
      },
    ],
    code: `function membershipFactory(points) {
  if (points >= 1000) {
    return { level: "Gold", benefits: 3 };
  } else if (points >= 500) {
    return { level: "Silver", benefits: 2 };
  } else {
    return { level: "Bronze", benefits: 1 };
  }
}

console.log(membershipFactory(750));`,
    output: `{ level: 'Silver', benefits: 2 }`,
    explanation: [
      'membershipFactory() accepts the number of points.',
      'The first condition checks whether the points qualify for Gold.',
      'The second condition checks whether the points qualify for Silver.',
      'If neither condition matches, the Bronze object is returned.',
      'The returned object represents the membership selected by the factory.',
    ],
    practice:
      'Add a Platinum membership level for members with at least 2000 points.',
  },

  'Factory with Object Mapping': {
    title: 'Factory with Object Mapping',
    description:
      'Learn how object properties can map requests to creation functions.',
    sections: [
      {
        heading: 'What is Factory with Object Mapping?',
        paragraphs: [
          'Object Mapping uses an object whose properties are associated with creation functions. The requested type is used as a key to access the corresponding function.',
          'This can reduce repeated conditional statements and make creation options easier to organize.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Creation functions are stored as object properties.',
          'The caller supplies a key.',
          'The factory looks up the matching function.',
          'The function is executed to create the object.',
        ],
      },
    ],
    code: `const productCreators = {
  book: () => ({ type: "Book", price: 250 }),
  pen: () => ({ type: "Pen", price: 20 }),
  bag: () => ({ type: "Bag", price: 800 })
};

function productFactory(type) {
  return productCreators[type]?.() ?? null;
}

console.log(productFactory("book"));`,
    output: `{ type: 'Book', price: 250 }`,
    explanation: [
      'productCreators stores functions associated with product keys.',
      'Each function creates a particular product.',
      'productFactory() receives the requested type.',
      'The type is used to access the matching creation function.',
      'Optional chaining prevents calling a missing function.',
      'The nullish coalescing operator returns null if the requested creator is unavailable.',
    ],
    practice:
      'Add a shoes creator that returns a shoes object with a price.',
  },

  'Factory with Dictionary / Lookup Table': {
    title: 'Factory with Dictionary / Lookup Table',
    description:
      'Learn how a lookup table can store and retrieve object creation handlers.',
    sections: [
      {
        heading: 'What is a Factory with a Lookup Table?',
        paragraphs: [
          'A lookup-table factory stores creation handlers in a keyed collection. When a request arrives, the factory retrieves the handler associated with that key.',
          'In JavaScript, a Map can be used as a dictionary for storing creator functions.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Creator functions are stored in a Map.',
          'The request identifies a key.',
          'The factory retrieves the corresponding creator.',
          'The creator is called to produce the object.',
        ],
      },
    ],
    code: `const creators = new Map();

creators.set("printer", () => ({
  type: "Printer",
  connection: "USB"
}));

creators.set("scanner", () => ({
  type: "Scanner",
  connection: "Wi-Fi"
}));

function deviceFactory(type) {
  const creator = creators.get(type);
  return creator ? creator() : null;
}

console.log(deviceFactory("scanner"));`,
    output: `{ type: 'Scanner', connection: 'Wi-Fi' }`,
    explanation: [
      'creators is a Map that stores creation functions.',
      'set() registers a function under a key.',
      'deviceFactory() retrieves the creator using get().',
      'The retrieved creator is executed if it exists.',
      'The function returns null when no creator is registered.',
    ],
    practice:
      'Register a projector creator in the Map and request a projector from the factory.',
  },

  'Factory with Registration': {
    title: 'Factory with Registration',
    description:
      'Learn how a factory can allow creation handlers to be registered dynamically.',
    sections: [
      {
        heading: 'What is Factory with Registration?',
        paragraphs: [
          'A Registration Factory maintains a collection of creator functions that can be added through a registration method. The factory does not need to know every possible product in advance.',
          'This approach makes it possible to extend the factory by registering additional creation handlers.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The factory maintains a registry.',
          'A creator is registered under a name.',
          'The factory receives a creation request.',
          'The matching registered creator is executed.',
        ],
      },
    ],
    code: `class ShapeFactory {
  constructor() {
    this.registry = {};
  }

  register(name, creator) {
    this.registry[name] = creator;
  }

  create(name) {
    const creator = this.registry[name];
    return creator ? creator() : null;
  }
}

const factory = new ShapeFactory();

factory.register("circle", () => ({
  shape: "Circle",
  radius: 5
}));

console.log(factory.create("circle"));`,
    output: `{ shape: 'Circle', radius: 5 }`,
    explanation: [
      'ShapeFactory maintains a registry of creator functions.',
      'register() adds a creator to the registry.',
      'The circle creator is registered under the circle key.',
      'create() looks up the requested creator.',
      'The creator is executed and returns the Circle object.',
      'New types can be added without changing the factory creation method.',
    ],
    practice:
      'Register a square creator that returns a square object with a width property.',
  },

  'Factory with Dependency Injection': {
    title: 'Factory with Dependency Injection',
    description:
      'Learn how a factory can receive dependencies instead of creating them internally.',
    sections: [
      {
        heading: 'What is Factory with Dependency Injection?',
        paragraphs: [
          'Dependency Injection is a technique where an object or function receives the resources or services it needs from another part of the application.',
          'When applied to a factory, dependencies can be supplied to the factory so object creation can use externally provided services or components.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A dependency is created outside the factory.',
          'The dependency is passed into the factory.',
          'The factory uses the supplied dependency during object creation.',
          'The resulting object can use the injected resource.',
        ],
      },
    ],
    code: `function createReportFactory(storage) {
  return {
    createReport(data) {
      return {
        data,
        save() {
          storage.save(data);
        }
      };
    }
  };
}

const storage = {
  save(data) {
    console.log("Saved:", data);
  }
};

const factory = createReportFactory(storage);
const report = factory.createReport("Monthly Report");

report.save();`,
    output: `Saved: Monthly Report`,
    explanation: [
      'createReportFactory() receives a storage dependency.',
      'The factory does not create the storage service itself.',
      'createReport() produces a report object.',
      'The report object uses the injected storage dependency.',
      'The storage implementation can be replaced without changing the factory.',
    ],
    practice:
      'Create a second storage implementation that prints a different message and pass it to the factory.',
  },

  'Factory with Configuration': {
    title: 'Factory with Configuration',
    description:
      'Learn how configuration values can determine how objects are created.',
    sections: [
      {
        heading: 'What is Factory with Configuration?',
        paragraphs: [
          'A Configuration Factory uses settings or configuration values to control object creation. The factory reads the configuration and creates an object with the appropriate properties or behavior.',
          'This approach is useful when objects need to be created according to application settings, environment values, or user-defined options.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Configuration values are prepared.',
          'The configuration is passed to the factory.',
          'The factory interprets the values.',
          'An object is created based on the configuration.',
        ],
      },
    ],
    code: `function serverFactory(config) {
  return {
    host: config.host,
    port: config.port,
    secure: config.secure,
    mode: config.secure ? "HTTPS" : "HTTP"
  };
}

const server = serverFactory({
  host: "localhost",
  port: 3000,
  secure: true
});

console.log(server);`,
    output: `{
  host: 'localhost',
  port: 3000,
  secure: true,
  mode: 'HTTPS'
}`,
    explanation: [
      'serverFactory() accepts a configuration object.',
      'The configuration contains the server host, port, and security setting.',
      'The factory copies the configuration values into the returned object.',
      'The secure value determines the mode property.',
      'The factory creates the server object based on the supplied configuration.',
    ],
    practice:
      'Create a configuration that produces an HTTP server using a different port.',
  },

  'Factory with Prototype': {
    title: 'Factory with Prototype',
    description:
      'Learn how a factory can create objects using prototype-based inheritance or cloning.',
    sections: [
      {
        heading: 'What is Factory with Prototype?',
        paragraphs: [
          'A Prototype-based Factory creates objects using an existing object as a prototype. Instead of constructing a completely new object structure, it can create an object that inherits from a prototype.',
          'JavaScript supports this approach through Object.create().',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'An object is prepared as a prototype.',
          'The factory uses the prototype as a base.',
          'A new object is created using Object.create().',
          'Additional properties can be assigned to the new object.',
        ],
      },
    ],
    code: `const vehiclePrototype = {
  describe() {
    return \`\${this.brand} vehicle\`;
  }
};

function vehicleFactory(brand, wheels) {
  const vehicle = Object.create(vehiclePrototype);
  vehicle.brand = brand;
  vehicle.wheels = wheels;
  return vehicle;
}

const vehicle = vehicleFactory("Honda", 2);
console.log(vehicle.describe());`,
    output: `Honda vehicle`,
    explanation: [
      'vehiclePrototype contains a shared describe() method.',
      'Object.create() creates a new object whose prototype is vehiclePrototype.',
      'The factory assigns brand and wheels properties to the new object.',
      'The object inherits describe() from the prototype.',
      'The factory returns the created object.',
    ],
    practice:
      'Create another vehicle using the factory and verify that both objects can use describe().',
  },

  'Factory with Builder Pattern': {
    title: 'Factory with Builder Pattern',
    description:
      'Learn how objects can be assembled step by step through a builder.',
    sections: [
      {
        heading: 'What is Factory with Builder Pattern?',
        paragraphs: [
          'The Builder Pattern separates the construction of a complex object from the steps used to build it. A builder provides methods for configuring different parts of an object before returning the finished result.',
          'A factory can use a builder or provide a builder-like creation workflow when objects require multiple configuration steps.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A builder starts with an initial object.',
          'Methods configure individual properties.',
          'The configuration steps can be chained.',
          'build() returns the completed object.',
        ],
      },
    ],
    code: `class ComputerBuilder {
  constructor() {
    this.computer = {};
  }

  setCPU(cpu) {
    this.computer.cpu = cpu;
    return this;
  }

  setRAM(ram) {
    this.computer.ram = ram;
    return this;
  }

  setStorage(storage) {
    this.computer.storage = storage;
    return this;
  }

  build() {
    return this.computer;
  }
}

const computer = new ComputerBuilder()
  .setCPU("Intel i5")
  .setRAM("16GB")
  .setStorage("512GB SSD")
  .build();

console.log(computer);`,
    output: `{ cpu: 'Intel i5', ram: '16GB', storage: '512GB SSD' }`,
    explanation: [
      'ComputerBuilder provides methods for configuring a computer.',
      'setCPU() assigns the CPU value.',
      'setRAM() assigns the RAM value.',
      'setStorage() assigns the storage value.',
      'Each configuration method returns this, allowing method chaining.',
      'build() returns the completed computer object.',
    ],
    practice:
      'Add a setGPU() method and use it when building a computer.',
  },

  'Factory with Singleton': {
    title: 'Factory with Singleton',
    description:
      'Learn how a factory can ensure that a shared object instance is reused.',
    sections: [
      {
        heading: 'What is Factory with Singleton?',
        paragraphs: [
          'The Singleton Pattern restricts a creation mechanism so that a shared instance is reused instead of creating multiple independent instances.',
          'A factory can manage access to the shared object and return the same instance whenever it is requested.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The factory keeps track of an instance.',
          'The first request creates the instance.',
          'Later requests return the existing instance.',
          'The same object is reused.',
        ],
      },
    ],
    code: `class Settings {
  constructor() {
    this.theme = "light";
  }
}

class SettingsFactory {
  static instance = null;

  static getInstance() {
    if (!SettingsFactory.instance) {
      SettingsFactory.instance = new Settings();
    }

    return SettingsFactory.instance;
  }
}

const settings1 = SettingsFactory.getInstance();
const settings2 = SettingsFactory.getInstance();

console.log(settings1 === settings2);`,
    output: `true`,
    explanation: [
      'Settings represents the shared object.',
      'SettingsFactory stores the shared instance in a static property.',
      'getInstance() checks whether an instance already exists.',
      'The first call creates the Settings object.',
      'Later calls return the stored object.',
      'The comparison is true because both variables reference the same object.',
    ],
    practice:
      'Change the theme property through settings1 and check whether settings2 sees the same value.',
  },

  'Factory with Strategy Pattern': {
    title: 'Factory with Strategy Pattern',
    description:
      'Learn how a factory can create objects that use interchangeable strategies.',
    sections: [
      {
        heading: 'What is Factory with Strategy Pattern?',
        paragraphs: [
          'The Strategy Pattern allows behavior to be represented by interchangeable strategies. A factory can create objects configured with a selected strategy.',
          'This combination separates the creation of an object from the behavior that the object will use.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Different strategies define different behaviors.',
          'The factory selects or supplies a strategy.',
          'The created object receives the selected strategy.',
          'The object uses the strategy to perform its behavior.',
        ],
      },
    ],
    code: `const strategies = {
  standard: price => price,
  discount: price => price * 0.9,
  premium: price => price * 0.8
};

function paymentFactory(type) {
  return {
    calculate(price) {
      const strategy = strategies[type];
      return strategy ? strategy(price) : price;
    }
  };
}

const payment = paymentFactory("discount");
console.log(payment.calculate(100));`,
    output: `90`,
    explanation: [
      'strategies stores different price-calculation behaviors.',
      'Each strategy accepts a price and returns a calculated value.',
      'paymentFactory() accepts the strategy type.',
      'The created payment object uses the selected strategy.',
      'calculate() retrieves and executes the selected strategy.',
      'The discount strategy reduces the price by ten percent.',
    ],
    practice:
      'Add a student strategy that reduces the price by fifteen percent.',
  },

  'Factory with Dependency Injection Container': {
    title: 'Factory with Dependency Injection Container',
    description:
      'Learn how a container can register dependencies and resolve objects automatically.',
    sections: [
      {
        heading: 'What is a Dependency Injection Container?',
        paragraphs: [
          'A Dependency Injection Container is a centralized structure that stores dependencies and provides them when requested. Instead of manually passing every dependency throughout an application, the container can resolve registered dependencies.',
          'A container can also be used as a creation system for objects that depend on other objects.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Dependencies or creation functions are registered.',
          'The container stores the registrations.',
          'A request identifies the required dependency.',
          'The container resolves and returns the requested object.',
        ],
      },
    ],
    code: `class Container {
  constructor() {
    this.services = new Map();
  }

  register(name, factory) {
    this.services.set(name, factory);
  }

  resolve(name) {
    const factory = this.services.get(name);
    return factory ? factory(this) : null;
  }
}

const container = new Container();

container.register("logger", () => ({
  log(message) {
    console.log(message);
  }
}));

container.register("app", c => ({
  logger: c.resolve("logger")
}));

const app = container.resolve("app");
app.logger.log("Application started");`,
    output: `Application started`,
    explanation: [
      'Container stores registered creation functions in a Map.',
      'register() associates a name with a factory function.',
      'The logger registration creates a logger object.',
      'The app registration resolves the logger dependency.',
      'resolve() retrieves and executes the registered factory.',
      'The application receives an object whose logger dependency was resolved by the container.',
    ],
    practice:
      'Register a configuration service and make the application object depend on it.',
  },

  'Factory with Plugin Architecture': {
    title: 'Factory with Plugin Architecture',
    description:
      'Learn how a factory can create objects from dynamically registered plugins.',
    sections: [
      {
        heading: 'What is Factory with Plugin Architecture?',
        paragraphs: [
          'A Plugin Architecture allows an application to extend its functionality through independently registered components. A factory can create plugin instances based on the plugins available in its registry.',
          'This approach supports extensibility because new plugins can be added without modifying the central creation logic.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'Plugins provide their creation functions.',
          'The factory registers the plugins.',
          'The caller requests a plugin by name.',
          'The factory creates and returns the selected plugin.',
        ],
      },
    ],
    code: `class PluginFactory {
  constructor() {
    this.plugins = {};
  }

  register(name, plugin) {
    this.plugins[name] = plugin;
  }

  create(name) {
    const Plugin = this.plugins[name];
    return Plugin ? new Plugin() : null;
  }
}

class LoggerPlugin {
  run() {
    return "Logger plugin activated";
  }
}

class AnalyticsPlugin {
  run() {
    return "Analytics plugin activated";
  }
}

const factory = new PluginFactory();

factory.register("logger", LoggerPlugin);
factory.register("analytics", AnalyticsPlugin);

console.log(factory.create("logger").run());`,
    output: `Logger plugin activated`,
    explanation: [
      'PluginFactory stores registered plugin constructors.',
      'register() adds a plugin to the registry.',
      'LoggerPlugin and AnalyticsPlugin provide separate plugin functionality.',
      'create() looks up the requested plugin.',
      'The factory creates a plugin instance using new.',
      'The created plugin runs its own functionality.',
    ],
    practice:
      'Create a SecurityPlugin with a run() method and register it with the factory.',
  },
}