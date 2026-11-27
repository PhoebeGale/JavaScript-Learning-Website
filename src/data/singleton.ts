export const singletonTopics = [
  'Class Singleton',
  'Static Property Singleton',
  'Private Constructor-style Singleton',
  'Static Method Singleton',
  'Closure Singleton',
  'Module Singleton',
  'IIFE Singleton',
  'Object Literal Singleton',
  'Factory Singleton',
  'Lazy Singleton',
  'Eager Singleton',
  'Database Singleton',
  'Logger Singleton',
  'Configuration Singleton',
  'Cache Singleton',
  'Authentication Singleton',
  'Session Singleton',
  'API Client Singleton',
  'Event Manager Singleton',
  'State Manager Singleton',
]

export const singletonIntroduction = {
  title: 'Singleton Pattern in JavaScript',
  description:
    'Explore different ways to create and access one shared instance of an object or service in JavaScript.',
  sections: [
    {
      heading: 'What is the Singleton Pattern?',
      paragraphs: [
        'The Singleton Pattern is a design pattern that ensures an object or service has only one shared instance within a particular application context. Instead of creating separate objects whenever a service is needed, the application reuses the same instance.',
        'In JavaScript, Singleton behavior can be implemented in several ways, including classes, closures, modules, object literals, factory functions, and other techniques.',
      ],
    },
    {
      heading: 'Why Use the Singleton Pattern?',
      paragraphs: [
        'Some objects are intended to be shared across different parts of an application. Creating multiple copies of these objects can result in inconsistent information, duplicated resources, or unnecessary operations.',
      ],
      bullets: [
        'Maintain one shared instance of an object or service.',
        'Provide a common access point to shared functionality.',
        'Prevent unnecessary repeated object creation.',
        'Keep shared information consistent across the application.',
        'Reuse resources such as configuration, logging, caches, or service managers.',
      ],
    },
    {
      heading: 'How the Singleton Pattern Works',
      paragraphs: [
        'A Singleton implementation controls how its instance is created and accessed. Depending on the implementation, the instance may be created immediately or only when it is first requested.',
      ],
      bullets: [
        'The object or service is created.',
        'The implementation stores or controls access to the instance.',
        'When another part of the application requests the instance, the existing one is returned.',
        'The application reuses the shared instance instead of creating another one.',
      ],
    },
    {
      heading: 'Common Singleton Implementations',
      paragraphs: [
        'JavaScript provides different ways to implement Singleton behavior. Some use class-based structures, while others rely on closures, modules, functions, or object literals. These implementations share the goal of reusing one instance, but they differ in how they create, store, and expose it.',
      ],
    },
  ],
}

export const singletonLessons: Record<
  string,
  {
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
> = {
  'Class Singleton': {
    title: 'Class Singleton',
    description:
      'Use a class to control object creation and reuse a single instance.',
    sections: [
      {
        heading: 'What is a Class Singleton?',
        paragraphs: [
          'A Class Singleton uses a class to manage the creation of an object. The class stores an instance and checks whether an instance already exists before creating a new one.',
          'If an instance already exists, the class returns that existing object. Otherwise, it creates and stores the first instance.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The class contains a variable or property that stores its instance.',
          'The constructor checks whether the instance already exists.',
          'If an instance exists, it returns the existing object.',
          'If no instance exists, the constructor creates and stores the object.',
        ],
      },
    ],
    code: `class AppSettings {
  constructor() {
    if (AppSettings.instance) {
      return AppSettings.instance;
    }

    this.theme = "Light";
    AppSettings.instance = this;
  }
}

const settings1 = new AppSettings();
const settings2 = new AppSettings();

console.log(settings1.theme);
console.log(settings1 === settings2);`,
    output: `Light
true`,
    explanation: [
      'AppSettings defines a class for managing application settings.',
      'The constructor checks whether AppSettings.instance already exists.',
      'If it exists, the constructor returns the stored instance.',
      'If it does not exist, the object is initialized with a theme property.',
      'The newly created object is stored in AppSettings.instance.',
      'Both variables refer to the same object, which is why the comparison returns true.',
    ],
    practice:
      'Create a class called MusicPlayer that allows only one shared instance. Add a volume property and verify that two created objects refer to the same instance.',
  },

  'Static Property Singleton': {
    title: 'Static Property Singleton',
    description:
      'Store the shared instance in a static property that belongs to the class itself.',
    sections: [
      {
        heading: 'What is a Static Property Singleton?',
        paragraphs: [
          'A static property belongs to the class rather than to individual objects. It can be used to store the shared Singleton instance so that every object creation attempt can access the same stored value.',
          'This approach makes the shared instance accessible through the class itself.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The class declares a static property to store the instance.',
          'The constructor checks the static property.',
          'The existing instance is returned if it is already stored.',
          'The first object is stored in the static property.',
        ],
      },
    ],
    code: `class Settings {
  static instance;

  constructor() {
    if (Settings.instance) {
      return Settings.instance;
    }

    this.theme = "Light";
    Settings.instance = this;
  }
}

const first = new Settings();
const second = new Settings();

console.log(first.theme);
console.log(first === second);`,
    output: `Light
true`,
    explanation: [
      'Settings declares a static instance property.',
      'The static property belongs to the Settings class.',
      'The constructor checks Settings.instance before initializing a new object.',
      'The first instance is saved in Settings.instance.',
      'Subsequent calls return the stored instance.',
      'The comparison confirms that both variables reference the same object.',
    ],
    practice:
      'Create a static property Singleton for a shared NotificationSettings object. Store a notification preference and confirm that two instances share it.',
  },

  'Private Constructor-style Singleton': {
    title: 'Private Constructor-style Singleton',
    description:
      'Restrict direct instance creation and provide a controlled way to access the shared instance.',
    sections: [
      {
        heading: 'What is a Private Constructor-style Singleton?',
        paragraphs: [
          'This approach attempts to prevent users from creating objects directly. Instead, the class provides a controlled method that returns its shared instance.',
          'JavaScript does not support traditional private constructors in the same way as some other languages, but construction can be controlled using private class fields, private static methods, or other mechanisms.',
          'This example uses a private static method and a static access method to control creation. The constructor is not directly exposed as a private constructor, but the design restricts the creation pathway.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The class controls access to its instance.',
          'A private creation method initializes the object.',
          'A public access method provides the shared instance.',
          'The user retrieves the instance through the controlled method.',
        ],
      },
    ],
    code: `class DatabaseManager {
  static #instance;

  constructor() {
    if (DatabaseManager.#instance) {
      return DatabaseManager.#instance;
    }

    this.connected = true;
    DatabaseManager.#instance = this;
  }

  static getInstance() {
    if (!DatabaseManager.#instance) {
      DatabaseManager.#instance = new DatabaseManager();
    }

    return DatabaseManager.#instance;
  }
}

const db1 = DatabaseManager.getInstance();
const db2 = DatabaseManager.getInstance();

console.log(db1.connected);
console.log(db1 === db2);`,
    output: `true
true`,
    explanation: [
      'DatabaseManager declares a private static property named #instance.',
      'The private property cannot be accessed directly outside the class.',
      'The getInstance() method checks whether an instance already exists.',
      'If no instance exists, it creates one.',
      'The method returns the stored instance.',
      'Both calls to getInstance() return the same object.',
    ],
    practice:
      'Create a class called PrinterManager with a private static instance and a getInstance() method. Add a printerName property and verify that the same instance is returned.',
  },

  'Static Method Singleton': {
    title: 'Static Method Singleton',
    description:
      'Use a static method as the centralized access point for the shared instance.',
    sections: [
      {
        heading: 'What is a Static Method Singleton?',
        paragraphs: [
          'A Static Method Singleton provides a static method that users call to retrieve the shared object. The method is responsible for creating the instance when needed and returning it whenever it is requested.',
          'Because the method belongs to the class, users do not need to create an object before accessing the shared instance.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The class stores the shared instance.',
          'A static method checks whether an instance exists.',
          'The method creates the instance if necessary.',
          'The method returns the stored instance.',
        ],
      },
    ],
    code: `class Counter {
  static instance;

  constructor() {
    this.count = 0;
  }

  static getInstance() {
    if (!Counter.instance) {
      Counter.instance = new Counter();
    }

    return Counter.instance;
  }

  increment() {
    this.count++;
  }
}

const counter1 = Counter.getInstance();
const counter2 = Counter.getInstance();

counter1.increment();

console.log(counter2.count);
console.log(counter1 === counter2);`,
    output: `1
true`,
    explanation: [
      'Counter contains a static instance property.',
      'getInstance() is a static method that can be called directly on Counter.',
      'The method creates a Counter object only if an instance has not been stored.',
      'The returned object is saved and reused.',
      'counter1 and counter2 point to the same object.',
      'Incrementing counter1 changes the value seen through counter2.',
    ],
    practice:
      'Create a static getInstance() method for a shared ScoreManager. Add a score property and a method that increases the score.',
  },

  'Closure Singleton': {
    title: 'Closure Singleton',
    description:
      'Use a closure to keep the shared instance private and expose methods to access it.',
    sections: [
      {
        heading: 'What is a Closure Singleton?',
        paragraphs: [
          'A Closure Singleton uses a function closure to preserve private variables. The shared instance is stored inside a function scope and cannot be accessed directly from outside.',
          'The returned function or object exposes controlled access to the instance while keeping the storage variable private.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'An outer function creates a private variable.',
          'The variable stores the Singleton instance.',
          'An inner function accesses the private variable.',
          'The inner function returns the stored instance.',
        ],
      },
    ],
    code: `const UserManager = (() => {
  let instance;

  function createInstance() {
    return {
      username: "Alex",
      role: "Admin"
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }

      return instance;
    }
  };
})();

const user1 = UserManager.getInstance();
const user2 = UserManager.getInstance();

console.log(user1.username);
console.log(user1 === user2);`,
    output: `Alex
true`,
    explanation: [
      'The outer function creates a private variable named instance.',
      'createInstance() defines how the UserManager object is created.',
      'The returned object exposes the getInstance() method.',
      'getInstance() checks whether the private instance exists.',
      'The instance is created only when it is first requested.',
      'The private variable is preserved through the closure.',
      'Both calls return the same shared object.',
    ],
    practice:
      'Create a closure Singleton called CartManager. Store an items array in the shared object and verify that two references access the same array.',
  },

  'Module Singleton': {
    title: 'Module Singleton',
    description:
      'Use a JavaScript module to share one exported object across imports.',
    sections: [
      {
        heading: 'What is a Module Singleton?',
        paragraphs: [
          'A Module Singleton takes advantage of JavaScript modules. When a module is imported by different parts of an application, its module code is generally evaluated once per module instance, and its exported object can be reused.',
          'This makes modules a natural way to share a service or object without repeatedly constructing it.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A module creates the shared object.',
          'The module exports the object.',
          'Other modules import the same exported reference.',
          'The shared object can be reused throughout the application.',
        ],
      },
    ],
    code: `// settings.js
const settings = {
  theme: "Light",
  language: "English"
};

export default settings;

// app.js
import settings from "./settings.js";

settings.theme = "Dark";

console.log(settings.theme);`,
    output: `Dark`,
    explanation: [
      'The settings module creates one object.',
      'The object is exported using export default.',
      'Another module imports the exported object.',
      'The imported reference points to the same exported object.',
      'Changing the theme modifies the shared object.',
      'Other modules importing the same module can access that updated object.',
    ],
    practice:
      'Create a module named appState.js that exports one shared object containing a status property. Import it into another file and modify the status.',
  },

  'IIFE Singleton': {
    title: 'IIFE Singleton',
    description:
      'Create and initialize a shared object immediately inside an Immediately Invoked Function Expression.',
    sections: [
      {
        heading: 'What is an IIFE Singleton?',
        paragraphs: [
          'An IIFE Singleton uses an Immediately Invoked Function Expression to create a private scope. The function runs immediately and returns an object that can be used as the shared instance.',
          'Variables inside the IIFE are not directly accessible outside the function unless they are exposed through the returned object.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The function is defined and immediately executed.',
          'Private variables are created inside the function.',
          'The function returns a shared object.',
          'The returned object becomes available to the application.',
        ],
      },
    ],
    code: `const Store = (() => {
  const data = {
    product: "Laptop",
    quantity: 1
  };

  return {
    getData() {
      return data;
    }
  };
})();

const store1 = Store.getData();
const store2 = Store.getData();

console.log(store1.product);
console.log(store1 === store2);`,
    output: `Laptop
true`,
    explanation: [
      'The IIFE is created and executed immediately.',
      'The data object is created inside the private scope.',
      'The returned object exposes the getData() method.',
      'getData() returns the private data object.',
      'Both calls access the same object stored inside the IIFE.',
      'The comparison returns true because both references point to the same object.',
    ],
    practice:
      'Create an IIFE Singleton named Inventory that stores a product and stock quantity. Return methods to retrieve the data.',
  },

  'Object Literal Singleton': {
    title: 'Object Literal Singleton',
    description:
      'Create a shared object directly using an object literal.',
    sections: [
      {
        heading: 'What is an Object Literal Singleton?',
        paragraphs: [
          'An Object Literal Singleton is created by defining one object directly. JavaScript does not automatically create another copy when the object is accessed or used through another variable.',
          'When other variables reference this object, they share the same underlying object.',
          'This approach is simple, but it does not prevent someone from creating additional objects with the same structure.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'A single object literal is created.',
          'The object is assigned to a variable.',
          'Other variables can reference the same object.',
          'Changes through one reference are visible through the others.',
        ],
      },
    ],
    code: `const ShoppingCart = {
  items: 0,

  addItem() {
    this.items++;
  }
};

const cart1 = ShoppingCart;
const cart2 = ShoppingCart;

cart1.addItem();

console.log(cart2.items);
console.log(cart1 === cart2);`,
    output: `1
true`,
    explanation: [
      'ShoppingCart is created as one object literal.',
      'The object contains an items property and an addItem() method.',
      'cart1 and cart2 are assigned the same object reference.',
      'Calling addItem() through cart1 increases the shared items property.',
      'cart2 sees the updated value because it references the same object.',
      'The comparison confirms that both variables refer to the same object.',
    ],
    practice:
      'Create a shared object literal named GameSettings with a volume property. Assign it to two variables and modify the volume through one variable.',
  },

  'Factory Singleton': {
    title: 'Factory Singleton',
    description:
      'Use a factory function that returns the same stored instance every time it is called.',
    sections: [
      {
        heading: 'What is a Factory Singleton?',
        paragraphs: [
          'A Factory Singleton combines a factory function with Singleton behavior. Instead of creating a new object every time the function is called, the factory stores an instance and returns the existing object after the first creation.',
          'A factory function normally creates objects, but this implementation changes its behavior by reusing the same object.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The factory stores an instance variable.',
          'The function checks whether the instance exists.',
          'The object is created only when the instance is missing.',
          'The stored object is returned for every subsequent call.',
        ],
      },
    ],
    code: `let instance;

function createGameManager() {
  if (!instance) {
    instance = {
      level: 1,
      player: "Alex"
    };
  }

  return instance;
}

const manager1 = createGameManager();
const manager2 = createGameManager();

manager1.level++;

console.log(manager2.level);
console.log(manager1 === manager2);`,
    output: `2
true`,
    explanation: [
      'The instance variable is declared outside the factory function.',
      'createGameManager() checks whether an instance has already been created.',
      'The object is created only during the first call.',
      'The instance is stored in the outer variable.',
      'Every subsequent call returns the same stored object.',
      'Updating manager1 also affects manager2 because both share the same instance.',
    ],
    practice:
      'Create a factory Singleton called TaskManager. Store a tasks array and make sure every call to the factory returns the same object.',
  },

  'Lazy Singleton': {
    title: 'Lazy Singleton',
    description:
      'Create the shared instance only when it is first requested.',
    sections: [
      {
        heading: 'What is a Lazy Singleton?',
        paragraphs: [
          'A Lazy Singleton delays creating its shared object until the application actually needs it. This can avoid unnecessary initialization when the object may not be used.',
          'The instance is created during the first access and reused afterward.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The instance is initially undefined.',
          'The application requests the instance.',
          'The instance is created during the first request.',
          'Later requests reuse the existing instance.',
        ],
      },
    ],
    code: `class ReportService {
  static instance;

  static getInstance() {
    if (!ReportService.instance) {
      console.log("Creating ReportService...");
      ReportService.instance = new ReportService();
    }

    return ReportService.instance;
  }

  generate() {
    return "Report generated";
  }
}

const report1 = ReportService.getInstance();
const report2 = ReportService.getInstance();

console.log(report1.generate());
console.log(report1 === report2);`,
    output: `Creating ReportService...
Report generated
true`,
    explanation: [
      'ReportService does not create an instance immediately.',
      'The static getInstance() method checks whether the instance exists.',
      'During the first call, the method creates a new ReportService.',
      'The instance is stored in ReportService.instance.',
      'The second call reuses the existing instance.',
      'The creation message appears only once.',
    ],
    practice:
      'Create a lazy Singleton called VideoPlayerManager. Make it create an instance only when getInstance() is first called.',
  },

  'Eager Singleton': {
    title: 'Eager Singleton',
    description:
      'Create the shared instance immediately rather than waiting for it to be requested.',
    sections: [
      {
        heading: 'What is an Eager Singleton?',
        paragraphs: [
          'An Eager Singleton creates its shared instance as soon as the Singleton structure is initialized. The object is available immediately, even if the application has not yet requested it.',
          'This approach can be useful when the object is expected to be used throughout the application and its initialization is relatively simple.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The instance is created during initialization.',
          'The shared object is stored.',
          'The application accesses the already-created instance.',
          'The same object is reused afterward.',
        ],
      },
    ],
    code: `class NotificationService {
  send(message) {
    return "Notification: " + message;
  }
}

// Create the instance immediately
const notificationService = new NotificationService();

const service1 = notificationService;
const service2 = notificationService;

console.log(service1.send("Welcome!"));
console.log(service1 === service2);`,
    output: `Notification: Welcome!
true`,
    explanation: [
      'NotificationService defines the functionality of the service.',
      'The instance is created immediately after the class definition.',
      'The instance is assigned to notificationService.',
      'service1 and service2 reference the same already-created object.',
      'The object is not created on demand; it is created before access.',
    ],
    practice:
      'Create an eager Singleton for a shared application timer. Initialize it immediately and assign it to two variables.',
  },

  'Database Singleton': {
    title: 'Database Singleton',
    description:
      'Reuse one database connection manager rather than creating separate connection managers throughout an application.',
    sections: [
      {
        heading: 'What is a Database Singleton?',
        paragraphs: [
          'A Database Singleton provides one shared database connection manager. In real applications, database connections can involve resources, configuration, and initialization work, so repeatedly creating separate connection managers may be unnecessary.',
          'A Singleton-style manager can centralize connection-related operations. This example simulates a connection manager without connecting to an actual database.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The class stores a shared connection manager.',
          'The manager is created only once.',
          'Application components access the shared manager.',
          'The manager provides a common connection status or operation.',
        ],
      },
    ],
    code: `class DatabaseManager {
  static instance;

  constructor() {
    if (DatabaseManager.instance) {
      return DatabaseManager.instance;
    }

    this.status = "Connected";
    DatabaseManager.instance = this;
  }

  getStatus() {
    return this.status;
  }
}

const db1 = new DatabaseManager();
const db2 = new DatabaseManager();

console.log(db1.getStatus());
console.log(db1 === db2);`,
    output: `Connected
true`,
    explanation: [
      'DatabaseManager represents a shared database connection manager.',
      'The constructor checks whether a manager already exists.',
      'The first instance initializes the status property.',
      'The instance is stored in DatabaseManager.instance.',
      'The second construction attempt returns the existing manager.',
      'Both references share the same connection manager.',
    ],
    practice:
      'Create a DatabaseManager that stores a database name. Make sure multiple construction attempts return the same manager.',
  },

  'Logger Singleton': {
    title: 'Logger Singleton',
    description:
      'Provide a centralized logging service that can be shared throughout an application.',
    sections: [
      {
        heading: 'What is a Logger Singleton?',
        paragraphs: [
          'A Logger Singleton provides one shared logging service. Instead of creating separate loggers in different parts of an application, the same logger can be reused to record messages.',
          'This example simulates a logger that stores log messages in one shared array.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The logger stores its shared instance.',
          'The application retrieves the logger.',
          'Messages are stored in the shared log collection.',
          'Different references can access the same logs.',
        ],
      },
    ],
    code: `class Logger {
  static instance;

  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }

    this.logs = [];
    Logger.instance = this;
  }

  log(message) {
    this.logs.push(message);
  }
}

const logger1 = new Logger();
const logger2 = new Logger();

logger1.log("Application started");

console.log(logger2.logs);
console.log(logger1 === logger2);`,
    output: `["Application started"]
true`,
    explanation: [
      'Logger manages a shared collection of log messages.',
      'The constructor checks whether a Logger instance already exists.',
      'The first instance initializes the logs array.',
      'The log() method adds messages to the shared array.',
      'logger2 accesses the message added through logger1.',
      'Both variables refer to the same Logger instance.',
    ],
    practice:
      'Create a Logger Singleton with a log() method that stores three messages. Retrieve the messages using another reference.',
  },

  'Configuration Singleton': {
    title: 'Configuration Singleton',
    description:
      'Maintain shared application configuration through one centralized object.',
    sections: [
      {
        heading: 'What is a Configuration Singleton?',
        paragraphs: [
          'A Configuration Singleton stores application settings in one shared object. Different parts of an application can access the same configuration rather than maintaining separate copies.',
          'This example stores basic application settings such as theme and language.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The Singleton stores configuration properties.',
          'The instance is created only once.',
          'The application retrieves the shared configuration.',
          'Changes to the configuration are visible through other references.',
        ],
      },
    ],
    code: `class AppConfig {
  static instance;

  constructor() {
    if (AppConfig.instance) {
      return AppConfig.instance;
    }

    this.theme = "Light";
    this.language = "English";

    AppConfig.instance = this;
  }
}

const config1 = new AppConfig();
const config2 = new AppConfig();

config1.theme = "Dark";

console.log(config2.theme);
console.log(config1 === config2);`,
    output: `Dark
true`,
    explanation: [
      'AppConfig represents shared application configuration.',
      'The constructor checks whether an instance exists.',
      'The first instance initializes the theme and language properties.',
      'The instance is stored in AppConfig.instance.',
      'config1 changes the shared theme.',
      'config2 sees the updated theme because both references share the same object.',
    ],
    practice:
      'Create an AppConfig Singleton with theme, language, and fontSize properties. Change one property through the first instance and retrieve it through another.',
  },

  'Cache Singleton': {
    title: 'Cache Singleton',
    description:
      'Reuse one shared cache to store and retrieve values across application components.',
    sections: [
      {
        heading: 'What is a Cache Singleton?',
        paragraphs: [
          'A Cache Singleton provides one shared storage object for temporary data. Rather than creating separate cache objects that may contain different values, the application can reuse a centralized cache.',
          'This example uses a Map to store key-value pairs. It demonstrates the pattern without implementing a real caching system.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The Singleton stores one cache instance.',
          'The instance contains a shared Map.',
          'Values are stored using keys.',
          'Other references retrieve the stored values from the same cache.',
        ],
      },
    ],
    code: `class Cache {
  static instance;

  constructor() {
    if (Cache.instance) {
      return Cache.instance;
    }

    this.data = new Map();
    Cache.instance = this;
  }

  set(key, value) {
    this.data.set(key, value);
  }

  get(key) {
    return this.data.get(key);
  }
}

const cache1 = new Cache();
const cache2 = new Cache();

cache1.set("user", "Alex");

console.log(cache2.get("user"));
console.log(cache1 === cache2);`,
    output: `Alex
true`,
    explanation: [
      'Cache represents a shared storage service.',
      'The constructor checks whether a Cache instance already exists.',
      'The first instance initializes the Map.',
      'set() stores a value using a key.',
      'get() retrieves the value from the shared Map.',
      'cache2 retrieves the value stored through cache1.',
    ],
    practice:
      'Create a Cache Singleton that stores a product name and price using a Map. Store the information through one instance and retrieve it through another.',
  },

  'Authentication Singleton': {
    title: 'Authentication Singleton',
    description:
      'Centralize authentication-related state using one shared authentication manager.',
    sections: [
      {
        heading: 'What is an Authentication Singleton?',
        paragraphs: [
          'An Authentication Singleton can provide one shared authentication state manager for an application. Components that need to know whether a user is authenticated can access the same manager.',
          'This example simulates authentication state. It does not implement real login security, token validation, or server authentication.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The authentication manager stores one instance.',
          'The instance contains shared authentication state.',
          'Login and logout methods modify that state.',
          'Other references access the updated state.',
        ],
      },
    ],
    code: `class AuthManager {
  static instance;

  constructor() {
    if (AuthManager.instance) {
      return AuthManager.instance;
    }

    this.isLoggedIn = false;
    this.username = null;

    AuthManager.instance = this;
  }

  login(username) {
    this.username = username;
    this.isLoggedIn = true;
  }
}

const auth1 = new AuthManager();
const auth2 = new AuthManager();

auth1.login("Alex");

console.log(auth2.isLoggedIn);
console.log(auth2.username);
console.log(auth1 === auth2);`,
    output: `true
Alex
true`,
    explanation: [
      'AuthManager represents a shared authentication state manager.',
      'The constructor checks whether an instance already exists.',
      'The first instance initializes isLoggedIn and username.',
      'login() changes the shared authentication state.',
      'auth2 sees the state updated through auth1.',
      'The comparison confirms that both variables reference the same object.',
    ],
    practice:
      'Create an AuthManager Singleton with login() and logout() methods. Use two references and confirm that both observe the same authentication state.',
  },

  'Session Singleton': {
    title: 'Session Singleton',
    description:
      'Maintain shared session information through one centralized session manager.',
    sections: [
      {
        heading: 'What is a Session Singleton?',
        paragraphs: [
          'A Session Singleton provides one shared session manager that stores session-related information for an application. Different components can access the same session state.',
          'This example simulates a session manager and does not implement actual server-side session security.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The session manager stores one shared instance.',
          'The instance contains session data.',
          'Methods update or retrieve session information.',
          'Other references use the same session manager.',
        ],
      },
    ],
    code: `class SessionManager {
  static instance;

  constructor() {
    if (SessionManager.instance) {
      return SessionManager.instance;
    }

    this.session = {
      user: "Alex",
      active: true
    };

    SessionManager.instance = this;
  }

  getSession() {
    return this.session;
  }
}

const session1 = new SessionManager();
const session2 = new SessionManager();

console.log(session2.getSession());
console.log(session1 === session2);`,
    output: `{
  user: "Alex",
  active: true
}
true`,
    explanation: [
      'SessionManager represents a shared session service.',
      'The constructor checks whether an instance already exists.',
      'The first instance initializes the session object.',
      'getSession() returns the shared session information.',
      'session2 retrieves the same data initialized through session1.',
      'Both references point to the same SessionManager object.',
    ],
    practice:
      'Create a SessionManager Singleton that stores a username and an active status. Add a method to retrieve the session.',
  },

  'API Client Singleton': {
    title: 'API Client Singleton',
    description:
      'Reuse one API client configuration and service object across application components.',
    sections: [
      {
        heading: 'What is an API Client Singleton?',
        paragraphs: [
          'An API Client Singleton provides one shared API client object. Applications may reuse a client that contains configuration such as a base URL, headers, or methods for requesting data.',
          'This example simulates an API client without making real network requests.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The API client stores one shared instance.',
          'The instance contains API configuration.',
          'The application calls the client methods.',
          'Other components reuse the same configured client.',
        ],
      },
    ],
    code: `class APIClient {
  static instance;

  constructor() {
    if (APIClient.instance) {
      return APIClient.instance;
    }

    this.baseURL = "https://api.example.com";
    APIClient.instance = this;
  }

  getURL(endpoint) {
    return this.baseURL + endpoint;
  }
}

const client1 = new APIClient();
const client2 = new APIClient();

console.log(client2.getURL("/users"));
console.log(client1 === client2);`,
    output: `https://api.example.com/users
true`,
    explanation: [
      'APIClient represents a shared API service.',
      'The constructor checks whether an APIClient instance already exists.',
      'The first instance initializes the baseURL.',
      'getURL() combines the base URL with a requested endpoint.',
      'client2 uses the same configuration created through client1.',
      'Both references point to the same API client.',
    ],
    practice:
      'Create an APIClient Singleton with a baseURL property and a method that combines the base URL with an endpoint.',
  },

  'Event Manager Singleton': {
    title: 'Event Manager Singleton',
    description:
      'Centralize event registration and notification using one shared event manager.',
    sections: [
      {
        heading: 'What is an Event Manager Singleton?',
        paragraphs: [
          'An Event Manager Singleton provides one shared object responsible for managing event listeners and notifying them when an event occurs.',
          'This example demonstrates a simple event manager that stores listeners and allows them to be called when an event is triggered.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The event manager stores one shared instance.',
          'Listeners are registered for event names.',
          'An event is triggered.',
          'The registered listeners are called.',
        ],
      },
    ],
    code: `class EventManager {
  static instance;

  constructor() {
    if (EventManager.instance) {
      return EventManager.instance;
    }

    this.events = {};
    EventManager.instance = this;
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }

    this.events[event].push(callback);
  }

  emit(event) {
    this.events[event]?.forEach(callback => callback());
  }
}

const events1 = new EventManager();
const events2 = new EventManager();

events1.on("start", () => console.log("Started"));

events2.emit("start");

console.log(events1 === events2);`,
    output: `Started
true`,
    explanation: [
      'EventManager represents a shared event service.',
      'The constructor checks whether an instance already exists.',
      'The first instance initializes the events object.',
      'on() registers a callback for a specific event.',
      'emit() calls the callbacks registered for that event.',
      'events2 triggers the event registered through events1 because both references share the same event manager.',
    ],
    practice:
      'Create an EventManager Singleton that registers a callback for an event named update and triggers that event using another reference.',
  },

  'State Manager Singleton': {
    title: 'State Manager Singleton',
    description:
      'Provide one shared state object that different parts of an application can access and modify.',
    sections: [
      {
        heading: 'What is a State Manager Singleton?',
        paragraphs: [
          'A State Manager Singleton centralizes application state in one shared object. Components or services that access the state manager can read or modify the same stored data.',
          'This example demonstrates a simple state manager. It is not a replacement for advanced state management libraries, but it illustrates shared state through Singleton behavior.',
        ],
      },
      {
        heading: 'How It Works',
        bullets: [
          'The state manager stores one instance.',
          'The instance contains shared application state.',
          'Methods retrieve or modify the state.',
          'Other references access the same state object.',
        ],
      },
    ],
    code: `class StateManager {
  static instance;

  constructor() {
    if (StateManager.instance) {
      return StateManager.instance;
    }

    this.state = {
      count: 0
    };

    StateManager.instance = this;
  }

  increment() {
    this.state.count++;
  }

  getState() {
    return this.state;
  }
}

const state1 = new StateManager();
const state2 = new StateManager();

state1.increment();

console.log(state2.getState());
console.log(state1 === state2);`,
    output: `{
  count: 1
}
true`,
    explanation: [
      'StateManager represents a shared application state service.',
      'The constructor checks whether an instance already exists.',
      'The first instance initializes the state object.',
      'increment() modifies the shared count.',
      'getState() returns the shared state.',
      'state2 sees the updated count because both references access the same instance.',
    ],
    practice:
      'Create a StateManager Singleton that stores a count. Add increment() and getState() methods and confirm that changes are visible through a second reference.',
  },
}