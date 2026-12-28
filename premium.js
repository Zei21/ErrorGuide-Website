/* ========================================
   ERRORGUIDE+ STORAGE
======================================== */

var premiumStorageKey = "errorGuidePlusActive";
var premiumProgressKey = "errorGuidePlusCompleted";
var premiumPointsKey = "errorGuidePlusPoints";
var premiumQuizProgressKey = "errorGuidePlusQuizzes";
var premiumActivityKey = "errorGuidePlusActivityDates";
var premiumCompletionHistoryKey = "errorGuidePlusCompletionHistory";
var premiumCertificateNameKey = "errorGuidePlusCertificateName";
var premiumCertificateGeneratedKey = "errorGuidePlusCertificateGenerated";
var premiumCurriculumVersionKey = "errorGuidePlusCurriculumVersion";

var currentPremiumLesson = null;
var PREMIUM_CURRICULUM_VERSION = "2";

/* ========================================
   LESSON CREATOR
======================================== */

function makePremiumLesson(
  stage,
  language,
  title,
  description,
  objectives,
  sections,
  question,
  options,
  answer,
  explanation,
  challenge
) {
  return {
    stage: stage,
    language: language,
    title: title,
    description: description,
    objectives: objectives,
    sections: sections,
    question: question,
    options: options,
    answer: answer,
    explanation: explanation,
    challenge: challenge
  };
}

/* ========================================
   PREMIUM LESSONS
   STAGE 1: CORE PROGRAMMING SKILLS
======================================== */

var premiumLessons = [

  /* ---------- JAVA 1 ---------- */

  makePremiumLesson(
    1, "Java",
    "Methods and Return Values",
    "Learn how to organize Java programs into reusable methods.",
    [
      "Understand how methods organize program instructions.",
      "Use parameters and arguments.",
      "Understand return types and returned values."
    ],
    [
      {
        title: "1. Creating Methods",
        explanation: "A method is a named block of code that performs a particular task. Instead of writing the same instructions repeatedly, you can create a method and call it whenever needed.",
        code: "public class Main {\n    static void greet() {\n        System.out.println(\"Welcome to Java!\");\n    }\n\n    public static void main(String[] args) {\n        greet();\n    }\n}",
        takeaway: "The greet() method contains the instruction, while calling greet() runs it."
      },
      {
        title: "2. Parameters and Return Values",
        explanation: "Parameters allow a method to receive information. A return statement sends a result back to the part of the program that called the method.",
        code: "public class Main {\n    static int addNumbers(int first, int second) {\n        return first + second;\n    }\n\n    public static void main(String[] args) {\n        int total = addNumbers(5, 3);\n        System.out.println(total);\n    }\n}",
        takeaway: "The method receives two numbers and returns their sum."
      }
    ],
    "Which keyword sends a value back from a method?",
    ["class", "return", "static"],
    1,
    "The return keyword sends a value back to the code that called the method.",
    {
      prompt: "Create a method named calculateSquare that receives a number and returns its square.",
      starter: "static int calculateSquare(int number) {\n    // Write your code here\n}",
      solution: "static int calculateSquare(int number) {\n    return number * number;\n}",
      explanation: "Multiplying the number by itself calculates its square."
    }
  ),

  /* ---------- JAVA 2 ---------- */

  makePremiumLesson(
    1, "Java",
    "Constructors and Object Initialization",
    "Learn how constructors prepare objects when they are created.",
    [
      "Explain the purpose of a constructor.",
      "Create a constructor with parameters.",
      "Initialize object properties."
    ],
    [
      {
        title: "1. Understanding Constructors",
        explanation: "A constructor is a special part of a class that runs when an object is created. Its name matches the class name, and it does not have a return type.",
        code: "class Student {\n    String name;\n\n    Student() {\n        name = \"Alex\";\n    }\n}",
        takeaway: "The constructor gives the Student object an initial name."
      },
      {
        title: "2. Constructors with Parameters",
        explanation: "A parameterized constructor receives values when an object is created. This allows different objects to start with different information.",
        code: "class Student {\n    String name;\n    int grade;\n\n    Student(String studentName, int studentGrade) {\n        name = studentName;\n        grade = studentGrade;\n    }\n}\n\nStudent student1 = new Student(\"Alex\", 12);",
        takeaway: "The constructor receives the student's name and grade during object creation."
      }
    ],
    "What is the main purpose of a constructor?",
    ["To initialize a new object", "To repeat a loop", "To print every variable"],
    0,
    "A constructor initializes an object when it is created.",
    {
      prompt: "Create a Book constructor that receives a title and stores it in a title variable.",
      starter: "class Book {\n    String title;\n\n    // Create your constructor here\n}",
      solution: "class Book {\n    String title;\n\n    Book(String bookTitle) {\n        title = bookTitle;\n    }\n}",
      explanation: "The constructor receives bookTitle and assigns it to the object's title."
    }
  ),

  /* ---------- JAVA 3 ---------- */

  makePremiumLesson(
    1, "Java",
    "Object-Oriented Programming in Java",
    "Explore encapsulation, inheritance, and polymorphism using Java.",
    [
      "Apply encapsulation using private fields.",
      "Use inheritance to extend a class.",
      "Understand method overriding and polymorphism."
    ],
    [
      {
        title: "1. Encapsulation",
        explanation: "Encapsulation protects an object's internal data. Private fields cannot be accessed directly from other classes, so public methods can control how the information is used.",
        code: "class Student {\n    private int score;\n\n    public void setScore(int newScore) {\n        if (newScore >= 0 && newScore <= 100) {\n            score = newScore;\n        }\n    }\n\n    public int getScore() {\n        return score;\n    }\n}",
        takeaway: "Private fields and public methods help control access to an object's data."
      },
      {
        title: "2. Inheritance and Polymorphism",
        explanation: "Inheritance allows a child class to receive features from a parent class. Method overriding lets the child class provide its own behavior for an inherited method.",
        code: "class Animal {\n    void makeSound() {\n        System.out.println(\"Animal sound\");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void makeSound() {\n        System.out.println(\"Bark\");\n    }\n}",
        takeaway: "Dog inherits from Animal but can provide its own version of makeSound()."
      }
    ],
    "Which concept protects an object's internal data?",
    ["Inheritance", "Encapsulation", "Iteration"],
    1,
    "Encapsulation controls access to an object's data.",
    {
      prompt: "Create a class named Cat that inherits from Animal.",
      starter: "class Animal {\n    void eat() {\n        System.out.println(\"Eating\");\n    }\n}\n\n// Create the Cat class here",
      solution: "class Cat extends Animal {\n}",
      explanation: "The extends keyword allows Cat to inherit from Animal."
    }
  ),

  /* ---------- JAVA 4 ---------- */

  makePremiumLesson(
    1, "Java",
    "Exception Handling in Java",
    "Handle unexpected situations and prevent programs from stopping unexpectedly.",
    [
      "Understand checked and unchecked exceptions.",
      "Use try, catch, and finally.",
      "Recognize how custom exceptions work."
    ],
    [
      {
        title: "1. Handling Exceptions",
        explanation: "An exception is an event that interrupts normal program execution. A try block contains code that may cause an exception, while catch handles a matching exception.",
        code: "try {\n    int result = 10 / 0;\n} catch (ArithmeticException error) {\n    System.out.println(\"Cannot divide by zero.\");\n}",
        takeaway: "The catch block handles the arithmetic exception."
      },
      {
        title: "2. Finally and Custom Exceptions",
        explanation: "A finally block runs after the try-catch process. A custom exception is a programmer-created exception used to describe a specific application problem.",
        code: "try {\n    System.out.println(\"Processing...\");\n} catch (Exception error) {\n    System.out.println(\"An error occurred.\");\n} finally {\n    System.out.println(\"Process finished.\");\n}",
        takeaway: "Use finally for cleanup instructions that should run after the try-catch process."
      }
    ],
    "Which block handles a matching exception?",
    ["try", "catch", "finally"],
    1,
    "The catch block handles an exception that matches its specified type.",
    {
      prompt: "Complete the condition so the program safely handles division by zero.",
      starter: "try {\n    int result = 20 / 0;\n} catch (________ error) {\n    System.out.println(\"Invalid division\");\n}",
      solution: "try {\n    int result = 20 / 0;\n} catch (ArithmeticException error) {\n    System.out.println(\"Invalid division\");\n}",
      explanation: "ArithmeticException is the exception type commonly associated with integer division by zero in Java."
    }
  ),

  /* ---------- JAVA 5 ---------- */

  makePremiumLesson(
    1, "Java",
    "Java Collections and ArrayList",
    "Work with groups of information using Java's collection tools.",
    [
      "Understand the purpose of ArrayList.",
      "Add, remove, and retrieve elements.",
      "Traverse collections using loops."
    ],
    [
      {
        title: "1. Using ArrayList",
        explanation: "An ArrayList stores a group of elements and can change its size as items are added or removed. It is useful when the number of elements is not fixed.",
        code: "import java.util.ArrayList;\n\nArrayList<String> names = new ArrayList<>();\nnames.add(\"Alex\");\nnames.add(\"Sam\");\n\nSystem.out.println(names.get(0));",
        takeaway: "The get() method retrieves an item using its index."
      },
      {
        title: "2. Updating and Traversing Data",
        explanation: "Collections provide methods for updating and checking stored information. A loop can process each item in the collection.",
        code: "ArrayList<String> names = new ArrayList<>();\nnames.add(\"Alex\");\nnames.add(\"Sam\");\nnames.remove(\"Alex\");\n\nfor (String name : names) {\n    System.out.println(name);\n}",
        takeaway: "A for-each loop visits each element in the collection."
      }
    ],
    "Which method retrieves an ArrayList item using its index?",
    ["add()", "get()", "remove()"],
    1,
    "The get() method returns the element located at the specified index.",
    {
      prompt: "Add the name Mia to an ArrayList named students.",
      starter: "ArrayList<String> students = new ArrayList<>();\n\n// Add Mia here",
      solution: "ArrayList<String> students = new ArrayList<>();\nstudents.add(\"Mia\");",
      explanation: "The add() method inserts a new element into the ArrayList."
    }
  ),

  /* ========================================
     STAGE 1: C#
  ======================================== */

  /* ---------- C# 1 ---------- */

  makePremiumLesson(
    1, "C#",
    "Methods and Method Overloading",
    "Create reusable C# methods and understand method overloading.",
    [
      "Create methods that perform specific tasks.",
      "Use parameters and return values.",
      "Understand method overloading."
    ],
    [
      {
        title: "1. Creating Methods",
        explanation: "A method is a reusable block of code that performs a task. C# methods can receive parameters and return information.",
        code: "class Program {\n    static void Greet() {\n        Console.WriteLine(\"Welcome to C#!\");\n    }\n\n    static void Main() {\n        Greet();\n    }\n}",
        takeaway: "Calling Greet() runs the instructions inside the method."
      },
      {
        title: "2. Method Overloading",
        explanation: "Method overloading allows multiple methods to share the same name as long as their parameter lists are different.",
        code: "static int Add(int first, int second) {\n    return first + second;\n}\n\nstatic double Add(double first, double second) {\n    return first + second;\n}",
        takeaway: "The compiler selects the suitable Add method based on the arguments."
      }
    ],
    "What makes overloaded methods different?",
    ["Their parameter lists", "Their class names", "Their file names"],
    0,
    "Overloaded methods have the same name but different parameter lists.",
    {
      prompt: "Create a method named Multiply that receives two integers and returns their product.",
      starter: "static int Multiply(int first, int second) {\n    // Write your code here\n}",
      solution: "static int Multiply(int first, int second) {\n    return first * second;\n}",
      explanation: "The multiplication operator returns the product of the two parameters."
    }
  ),

  /* ---------- C# 2 ---------- */

  makePremiumLesson(
    1, "C#",
    "Constructors and Properties",
    "Initialize C# objects and manage their information using properties.",
    [
      "Understand how constructors initialize objects.",
      "Create constructors with parameters.",
      "Use properties to access object information."
    ],
    [
      {
        title: "1. Constructors",
        explanation: "A constructor runs when an object is created. It is commonly used to assign initial values to an object's fields or properties.",
        code: "class Student {\n    public string Name;\n\n    public Student() {\n        Name = \"Alex\";\n    }\n}",
        takeaway: "The constructor assigns an initial value when a Student object is created."
      },
      {
        title: "2. Properties",
        explanation: "Properties provide a controlled way to read or change an object's data. The get accessor reads a value, while set assigns a value.",
        code: "class Student {\n    public string Name { get; set; }\n\n    public Student(string name) {\n        Name = name;\n    }\n}\n\nStudent student1 = new Student(\"Mia\");",
        takeaway: "The Name property allows the program to access or update the student's name."
      }
    ],
    "Which accessor is used to read a property?",
    ["set", "get", "new"],
    1,
    "The get accessor returns the current value of a property.",
    {
      prompt: "Create a Product constructor that receives a product name.",
      starter: "class Product {\n    public string Name { get; set; }\n\n    // Add the constructor here\n}",
      solution: "class Product {\n    public string Name { get; set; }\n\n    public Product(string name) {\n        Name = name;\n    }\n}",
      explanation: "The constructor receives a name and assigns it to the Name property."
    }
  ),

  /* ---------- C# 3 ---------- */

  makePremiumLesson(
    1, "C#",
    "Inheritance, Interfaces, and Polymorphism",
    "Build flexible C# programs using inheritance and interfaces.",
    [
      "Use base classes and derived classes.",
      "Understand method overriding.",
      "Recognize the purpose of interfaces."
    ],
    [
      {
        title: "1. Inheritance and Overriding",
        explanation: "A derived class can inherit members from a base class. The virtual keyword allows a method to be overridden, while override provides the derived class's version.",
        code: "class Animal {\n    public virtual void MakeSound() {\n        Console.WriteLine(\"Animal sound\");\n    }\n}\n\nclass Dog : Animal {\n    public override void MakeSound() {\n        Console.WriteLine(\"Bark\");\n    }\n}",
        takeaway: "Dog inherits from Animal and changes the behavior of MakeSound()."
      },
      {
        title: "2. Interfaces",
        explanation: "An interface defines members that a class agrees to implement. It helps different classes follow the same structure without requiring them to share a base class.",
        code: "interface IPrintable {\n    void Print();\n}\n\nclass Report : IPrintable {\n    public void Print() {\n        Console.WriteLine(\"Printing report...\");\n    }\n}",
        takeaway: "Report implements the Print method required by IPrintable."
      }
    ],
    "Which keyword is used when a class implements an interface?",
    ["implements", ":", "extends"],
    1,
    "In C#, a colon is used to indicate that a class implements an interface or inherits from a class.",
    {
      prompt: "Create a class named Report that implements the IPrintable interface.",
      starter: "interface IPrintable {\n    void Print();\n}\n\n// Create Report here",
      solution: "class Report : IPrintable {\n    public void Print() {\n        Console.WriteLine(\"Printing report...\");\n    }\n}",
      explanation: "The Report class uses a colon to implement IPrintable and provides its required Print method."
    }
  ),

  /* ---------- C# 4 ---------- */

  makePremiumLesson(
    1, "C#",
    "Exception Handling in C#",
    "Use exception handling to make C# programs more reliable.",
    [
      "Recognize common C# exceptions.",
      "Use try, catch, and finally.",
      "Understand custom exception classes."
    ],
    [
      {
        title: "1. Try and Catch",
        explanation: "The try block contains code that may cause an exception. The catch block handles the specified exception so the program can respond appropriately.",
        code: "try {\n    int number = 10;\n    int divisor = 0;\n    int result = number / divisor;\n} catch (DivideByZeroException error) {\n    Console.WriteLine(\"Cannot divide by zero.\");\n}",
        takeaway: "DivideByZeroException can be handled using a matching catch block."
      },
      {
        title: "2. Finally and Custom Exceptions",
        explanation: "The finally block runs after the try-catch process. Custom exception classes allow developers to represent application-specific problems.",
        code: "class InvalidScoreException : Exception {\n    public InvalidScoreException(string message)\n        : base(message) {\n    }\n}",
        takeaway: "A custom exception can provide a meaningful name and message for a specific problem."
      }
    ],
    "Which block runs after the try-catch process?",
    ["try", "catch", "finally"],
    2,
    "The finally block runs after the try-catch process, whether an exception occurred or not.",
    {
      prompt: "Complete the catch block to handle a division-by-zero exception.",
      starter: "try {\n    int result = 15 / 0;\n} catch (________ error) {\n    Console.WriteLine(\"Invalid division\");\n}",
      solution: "try {\n    int result = 15 / 0;\n} catch (DivideByZeroException error) {\n    Console.WriteLine(\"Invalid division\");\n}",
      explanation: "DivideByZeroException is the C# exception type used for division by zero."
    }
  ),

  /* ---------- C# 5 ---------- */

  makePremiumLesson(
    1, "C#",
    "Lists and Dictionaries",
    "Organize and retrieve groups of data using C# collections.",
    [
      "Use List to store multiple items.",
      "Understand how Dictionary stores key-value pairs.",
      "Add, remove, and retrieve collection elements."
    ],
    [
      {
        title: "1. Working with Lists",
        explanation: "A List stores multiple elements and can change size as items are added or removed. It is useful when the number of items may change.",
        code: "List<string> names = new List<string>();\nnames.Add(\"Alex\");\nnames.Add(\"Sam\");\nnames.Remove(\"Alex\");\n\nConsole.WriteLine(names.Count);",
        takeaway: "Count tells you how many elements are currently stored in the list."
      },
      {
        title: "2. Working with Dictionaries",
        explanation: "A Dictionary stores information as key-value pairs. Each key is used to locate its corresponding value.",
        code: "Dictionary<string, int> scores = new Dictionary<string, int>();\n\nscores.Add(\"Alex\", 90);\nscores.Add(\"Sam\", 85);\n\nConsole.WriteLine(scores[\"Alex\"]);",
        takeaway: "The key Alex is used to retrieve the value 90."
      }
    ],
    "What does a Dictionary store?",
    ["Only repeated values", "Key-value pairs", "Only numbers"],
    1,
    "A Dictionary stores information using unique keys and their corresponding values.",
    {
      prompt: "Add a student named Mia with a score of 95 to a Dictionary named scores.",
      starter: "Dictionary<string, int> scores = new Dictionary<string, int>();\n\n// Add Mia here",
      solution: "Dictionary<string, int> scores = new Dictionary<string, int>();\nscores.Add(\"Mia\", 95);",
      explanation: "The Add method stores the key Mia with the value 95."
    }
  ),

  /* ========================================
     STAGE 2: ADVANCED PROGRAMMING SKILLS
======================================== */

  /* ---------- JAVA 6 ---------- */

  makePremiumLesson(
    2, "Java",
    "Generics and Type Parameters",
    "Write reusable Java classes and methods that work with different data types.",
    [
      "Understand the purpose of generics.",
      "Create generic classes.",
      "Use type parameters in methods."
    ],
    [
      {
        title: "1. Generic Classes",
        explanation: "Generics allow a class to work with different data types while maintaining type safety. A type parameter such as T represents a type supplied when an object is created.",
        code: "class Box<T> {\n    private T value;\n\n    public void setValue(T value) {\n        this.value = value;\n    }\n\n    public T getValue() {\n        return value;\n    }\n}\n\nBox<String> box = new Box<>();\nbox.setValue(\"Hello\");",
        takeaway: "Box<String> creates a box that stores String values."
      },
      {
        title: "2. Generic Methods",
        explanation: "A generic method uses a type parameter so the same method can work with different data types.",
        code: "public static <T> void display(T item) {\n    System.out.println(item);\n}\n\n// Example calls\ndisplay(\"Hello\");\ndisplay(100);",
        takeaway: "The method can accept different types without needing a separate method for each type."
      }
    ],
    "What does T commonly represent in a generic class?",
    ["A type parameter", "A loop counter", "A fixed number"],
    0,
    "T is a type parameter that represents the data type supplied when using the generic class.",
    {
      prompt: "Create a generic Box object that stores an Integer.",
      starter: "class Box<T> {\n    T value;\n}\n\n// Create a Box that stores Integer values",
      solution: "Box<Integer> numberBox = new Box<>();",
      explanation: "Using Integer as the type argument makes the Box suitable for Integer values."
    }
  ),

  /* ---------- JAVA 7 ---------- */

  makePremiumLesson(
    2, "Java",
    "File Handling and NIO",
    "Read and write information in files using Java file-handling tools.",
    [
      "Understand file paths and file operations.",
      "Read text from a file.",
      "Write text to a file."
    ],
    [
      {
        title: "1. Reading Files",
        explanation: "Java provides file-handling classes that allow programs to read information stored in files. The Files class from java.nio.file includes convenient methods for this task.",
        code: "import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.io.IOException;\n\nPath path = Path.of(\"notes.txt\");\n\ntry {\n    String content = Files.readString(path);\n    System.out.println(content);\n} catch (IOException error) {\n    System.out.println(\"Unable to read file.\");\n}",
        takeaway: "readString() reads the text content of a file."
      },
      {
        title: "2. Writing Files",
        explanation: "A program can save information to a file using Files.writeString(). File operations may cause an IOException, so it is important to handle possible errors.",
        code: "import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.io.IOException;\n\nPath path = Path.of(\"notes.txt\");\n\ntry {\n    Files.writeString(path, \"Learning Java!\");\n} catch (IOException error) {\n    System.out.println(\"Unable to write file.\");\n}",
        takeaway: "writeString() writes text into the specified file."
      }
    ],
    "Which Java class provides readString() and writeString()?",
    ["Scanner", "Files", "ArrayList"],
    1,
    "The Files class provides methods for reading and writing file content.",
    {
      prompt: "Write the statement that saves Hello World! to notes.txt.",
      starter: "Path path = Path.of(\"notes.txt\");\n\n// Write the text to the file",
      solution: "Files.writeString(path, \"Hello World!\");",
      explanation: "Files.writeString() writes the supplied text to the specified path."
    }
  ),

  /* ---------- JAVA 8 ---------- */

  makePremiumLesson(
    2, "Java",
    "Lambda Expressions and Streams",
    "Process collections using modern Java functional programming features.",
    [
      "Understand lambda expression syntax.",
      "Use streams to process collection data.",
      "Filter and transform elements."
    ],
    [
      {
        title: "1. Lambda Expressions",
        explanation: "A lambda expression provides a shorter way to represent a function-like block of code. It is often used with functional interfaces.",
        code: "List<String> names = List.of(\"Alex\", \"Mia\", \"Sam\");\n\nnames.forEach(name -> {\n    System.out.println(name);\n});",
        takeaway: "The lambda expression describes what should happen to each name."
      },
      {
        title: "2. Filtering with Streams",
        explanation: "Streams allow a program to process data through operations such as filter and map. A filter keeps only elements that meet a condition.",
        code: "List<Integer> scores = List.of(70, 85, 90, 60);\n\nscores.stream()\n    .filter(score -> score >= 80)\n    .forEach(System.out::println);",
        takeaway: "The filter operation keeps only scores that are at least 80."
      }
    ],
    "Which stream operation keeps elements that meet a condition?",
    ["filter()", "remove()", "add()"],
    0,
    "filter() keeps elements that satisfy the condition supplied to it.",
    {
      prompt: "Complete the stream condition so only numbers greater than 10 are displayed.",
      starter: "numbers.stream()\n    .filter(number -> __________)\n    .forEach(System.out::println);",
      solution: "numbers.stream()\n    .filter(number -> number > 10)\n    .forEach(System.out::println);",
      explanation: "The condition number > 10 keeps values greater than ten."
    }
  ),

  /* ---------- JAVA 9 ---------- */

  makePremiumLesson(
    2, "Java",
    "Multithreading and Concurrency",
    "Understand how Java can perform multiple tasks using threads.",
    [
      "Understand what a thread is.",
      "Create and start a thread.",
      "Recognize basic concurrency concerns."
    ],
    [
      {
        title: "1. Creating a Thread",
        explanation: "A thread is a path of execution within a program. Java allows a program to create multiple threads so different tasks can run independently.",
        code: "class MyTask extends Thread {\n    public void run() {\n        System.out.println(\"Task is running\");\n    }\n}\n\nMyTask task = new MyTask();\ntask.start();",
        takeaway: "Calling start() begins a new thread and executes its run() method."
      },
      {
        title: "2. Runnable Tasks",
        explanation: "Runnable represents a task that can be executed by a thread. It separates the task's instructions from the thread that runs them.",
        code: "Runnable task = () -> {\n    System.out.println(\"Working in a thread\");\n};\n\nThread worker = new Thread(task);\nworker.start();",
        takeaway: "Runnable provides the task, while Thread runs that task."
      }
    ],
    "Which method starts a new Thread?",
    ["run()", "start()", "begin()"],
    1,
    "start() begins a new thread. The thread then executes its run() method.",
    {
      prompt: "Create a Thread using a Runnable variable named task.",
      starter: "Runnable task = () -> System.out.println(\"Working\");\n\n// Create and start the thread",
      solution: "Runnable task = () -> System.out.println(\"Working\");\n\nThread worker = new Thread(task);\nworker.start();",
      explanation: "A Thread can receive a Runnable task and start executing it."
    }
  ),

  /* ---------- JAVA 10 ---------- */

  makePremiumLesson(
    2, "Java",
    "Database Programming with JDBC",
    "Learn how Java applications connect to and interact with databases.",
    [
      "Understand the purpose of JDBC.",
      "Recognize database connections.",
      "Understand prepared statements."
    ],
    [
      {
        title: "1. Connecting to a Database",
        explanation: "JDBC stands for Java Database Connectivity. It provides an API that allows Java programs to communicate with supported databases through a database driver.",
        code: "import java.sql.Connection;\nimport java.sql.DriverManager;\nimport java.sql.SQLException;\n\nString url = \"jdbc:mysql://localhost:3306/school\";\n\ntry {\n    Connection connection = DriverManager.getConnection(\n        url, \"username\", \"password\"\n    );\n    System.out.println(\"Connected!\");\n} catch (SQLException error) {\n    System.out.println(\"Connection failed.\");\n}",
        takeaway: "DriverManager helps establish a connection using the database URL and credentials."
      },
      {
        title: "2. Prepared Statements",
        explanation: "Prepared statements allow a program to execute SQL commands with parameters. They are safer than building SQL commands by joining user input directly into a query.",
        code: "String sql = \"SELECT * FROM students WHERE id = ?\";\n\nPreparedStatement statement = connection.prepareStatement(sql);\nstatement.setInt(1, 5);\n\nResultSet results = statement.executeQuery();",
        takeaway: "The question mark is a parameter placeholder. setInt() supplies its value."
      }
    ],
    "What does JDBC allow a Java program to do?",
    ["Connect and communicate with databases", "Design website colors", "Create image files"],
    0,
    "JDBC provides Java applications with tools for communicating with databases.",
    {
      prompt: "Set the first parameter of a PreparedStatement to the integer 10.",
      starter: "PreparedStatement statement = connection.prepareStatement(sql);\n\n// Set the first parameter",
      solution: "PreparedStatement statement = connection.prepareStatement(sql);\nstatement.setInt(1, 10);",
      explanation: "setInt(1, 10) assigns the integer 10 to the first SQL parameter."
    }
  ),

  /* ========================================
     STAGE 2: C#
  ======================================== */

  /* ---------- C# 6 ---------- */

  makePremiumLesson(
    2, "C#",
    "Generics and Type Constraints",
    "Build reusable C# classes and methods with type-safe generics.",
    [
      "Understand generic classes and methods.",
      "Use type parameters.",
      "Recognize generic constraints."
    ],
    [
      {
        title: "1. Generic Classes",
        explanation: "Generics allow classes to work with different data types without creating a separate class for every type.",
        code: "class Box<T> {\n    public T Value { get; set; }\n}\n\nBox<string> textBox = new Box<string>();\ntextBox.Value = \"Hello\";",
        takeaway: "Box<string> creates a Box that stores string values."
      },
      {
        title: "2. Type Constraints",
        explanation: "A generic constraint limits which types can be used as a type argument. The where keyword introduces a constraint.",
        code: "class Repository<T> where T : class {\n    public T Item { get; set; }\n}",
        takeaway: "The class constraint requires T to be a reference type."
      }
    ],
    "Which keyword introduces a generic constraint in C#?",
    ["where", "using", "return"],
    0,
    "The where keyword defines conditions that a generic type must satisfy.",
    {
      prompt: "Create a Box object that stores integer values.",
      starter: "class Box<T> {\n    public T Value { get; set; }\n}\n\n// Create an integer Box",
      solution: "Box<int> numberBox = new Box<int>();",
      explanation: "The int type argument makes the Box store integer values."
    }
  ),

  /* ---------- C# 7 ---------- */

  makePremiumLesson(
    2, "C#",
    "LINQ and Data Querying",
    "Use Language Integrated Query to filter, sort, and select data.",
    [
      "Understand the purpose of LINQ.",
      "Filter and sort collections.",
      "Select specific information from data."
    ],
    [
      {
        title: "1. Filtering with LINQ",
        explanation: "LINQ stands for Language Integrated Query. It provides a consistent way to query collections and other supported data sources.",
        code: "int[] scores = { 70, 85, 90, 60 };\n\nvar passingScores = scores.Where(score => score >= 75);\n\nforeach (int score in passingScores) {\n    Console.WriteLine(score);\n}",
        takeaway: "Where() filters the collection using the condition supplied."
      },
      {
        title: "2. Sorting and Selecting",
        explanation: "LINQ provides methods such as OrderBy() and Select(). These allow a program to sort data and create results containing selected information.",
        code: "string[] names = { \"Sam\", \"Alex\", \"Mia\" };\n\nvar sortedNames = names.OrderBy(name => name);\n\nforeach (string name in sortedNames) {\n    Console.WriteLine(name);\n}",
        takeaway: "OrderBy() sorts the names in ascending order."
      }
    ],
    "Which LINQ method filters items based on a condition?",
    ["Select()", "Where()", "OrderBy()"],
    1,
    "Where() returns the elements that satisfy a specified condition.",
    {
      prompt: "Complete the LINQ query so it keeps numbers greater than 20.",
      starter: "var results = numbers.Where(number => __________);",
      solution: "var results = numbers.Where(number => number > 20);",
      explanation: "The condition number > 20 filters out values that are 20 or below."
    }
  ),

  /* ---------- C# 8 ---------- */

  makePremiumLesson(
    2, "C#",
    "Asynchronous Programming",
    "Use async and await to write responsive C# applications.",
    [
      "Understand asynchronous operations.",
      "Recognize Task and Task<T>.",
      "Use async and await."
    ],
    [
      {
        title: "1. Understanding Tasks",
        explanation: "A Task represents an operation that may finish in the future. Asynchronous programming helps applications perform operations without unnecessarily blocking the calling thread.",
        code: "using System.Threading.Tasks;\n\nstatic async Task ShowMessage() {\n    await Task.Delay(1000);\n    Console.WriteLine(\"Task finished!\");\n}",
        takeaway: "Task.Delay() represents an asynchronous delay, and await waits for it to finish."
      },
      {
        title: "2. Returning Values Asynchronously",
        explanation: "Task<T> represents an asynchronous operation that eventually returns a value of type T. The await keyword retrieves the result when the operation finishes.",
        code: "static async Task<int> GetScore() {\n    await Task.Delay(500);\n    return 95;\n}\n\nint score = await GetScore();",
        takeaway: "Task<int> represents an asynchronous operation that returns an integer."
      }
    ],
    "Which keyword is used to wait for an asynchronous operation?",
    ["async", "await", "return"],
    1,
    "The await keyword waits for an asynchronous operation to complete before continuing.",
    {
      prompt: "Create an asynchronous method that returns the number 100.",
      starter: "static async Task<int> GetResult() {\n    // Return 100\n}",
      solution: "static async Task<int> GetResult() {\n    await Task.Delay(100);\n    return 100;\n}",
      explanation: "The method returns a Task<int> and eventually provides the integer 100."
    }
  ),

  /* ---------- C# 9 ---------- */

  makePremiumLesson(
    2, "C#",
    "Delegates and Events",
    "Understand how C# uses delegates and events to connect different parts of an application.",
    [
      "Understand what delegates represent.",
      "Create and use a delegate.",
      "Recognize how events notify other objects."
    ],
    [
      {
        title: "1. Delegates",
        explanation: "A delegate is a type that represents references to methods with a matching signature. It allows methods to be passed around and called through a delegate variable.",
        code: "delegate void MessageHandler(string message);\n\nstatic void ShowMessage(string message) {\n    Console.WriteLine(message);\n}\n\nMessageHandler handler = ShowMessage;\nhandler(\"Hello!\");",
        takeaway: "The handler delegate refers to the ShowMessage method."
      },
      {
        title: "2. Events",
        explanation: "Events allow one object to notify other objects when something happens. A class can raise an event, while other parts of the program can subscribe to it.",
        code: "class Alarm {\n    public event Action Ring;\n\n    public void Activate() {\n        Ring?.Invoke();\n    }\n}",
        takeaway: "The event notifies subscribed methods when Activate() invokes it."
      }
    ],
    "What is the main purpose of an event?",
    ["To notify subscribers when something happens", "To create a loop", "To store a number"],
    0,
    "Events allow objects to notify subscribed methods when a particular action occurs.",
    {
      prompt: "Create a delegate named MessageHandler that accepts a string and returns nothing.",
      starter: "// Create the delegate here",
      solution: "delegate void MessageHandler(string message);",
      explanation: "The delegate represents methods that receive a string and return void."
    }
  ),

  /* ---------- C# 10 ---------- */

  makePremiumLesson(
    2, "C#",
    "Database Programming with Entity Framework Core",
    "Understand how C# applications work with databases using Entity Framework Core.",
    [
      "Understand what an ORM does.",
      "Recognize DbContext and entity classes.",
      "Understand basic database operations."
    ],
    [
      {
        title: "1. Understanding Entity Framework Core",
        explanation: "Entity Framework Core is an object-relational mapper. It allows C# developers to work with database records through objects and classes instead of writing every database operation manually.",
        code: "public class Student {\n    public int Id { get; set; }\n    public string Name { get; set; }\n}",
        takeaway: "The Student class represents a type of record that can be stored in a database."
      },
      {
        title: "2. DbContext and Database Operations",
        explanation: "DbContext represents a session with the database. It allows an application to track changes and save them using methods such as SaveChangesAsync().",
        code: "public class SchoolContext : DbContext {\n    public DbSet<Student> Students { get; set; }\n}\n\n// Example database operation\ncontext.Students.Add(new Student {\n    Name = \"Alex\"\n});\n\nawait context.SaveChangesAsync();",
        takeaway: "DbSet represents a collection of entities, while SaveChangesAsync() saves pending changes."
      }
    ],
    "What does Entity Framework Core help developers do?",
    ["Work with databases through objects", "Create animations", "Design CSS layouts"],
    0,
    "Entity Framework Core maps database records to objects and simplifies database operations.",
    {
      prompt: "Add a new Student object with the name Mia to the Students DbSet.",
      starter: "context.Students.Add(new Student {\n    // Add the student's name\n});",
      solution: "context.Students.Add(new Student {\n    Name = \"Mia\"\n});",
      explanation: "The Add method marks the new Student entity for insertion when changes are saved."
    }
  )
];

/* ========================================
   CURRICULUM VERSION UPDATE
======================================== */

function updatePremiumCurriculum() {
  var savedVersion = localStorage.getItem(premiumCurriculumVersionKey);

  if (savedVersion !== PREMIUM_CURRICULUM_VERSION) {
    /*
      Old lesson indexes belonged to the previous
      three-lesson curriculum. Clear those records
      so old progress cannot unlock Stage 2.
    */

    localStorage.removeItem(premiumProgressKey);
    localStorage.removeItem(premiumQuizProgressKey);
    localStorage.removeItem(premiumCompletionHistoryKey);
    localStorage.removeItem(premiumCertificateNameKey);
    localStorage.removeItem(premiumCertificateGeneratedKey);

    localStorage.setItem(
      premiumCurriculumVersionKey,
      PREMIUM_CURRICULUM_VERSION
    );
  }
}

updatePremiumCurriculum();

/* ========================================
   BASIC FUNCTIONS
======================================== */

function escapePremiumHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isPremiumActive() {
  return localStorage.getItem(premiumStorageKey) === "true";
}

function getPremiumProgress() {
  try {
    var saved = JSON.parse(localStorage.getItem(premiumProgressKey) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function getPremiumPoints() {
  var points = Number(localStorage.getItem(premiumPointsKey) || 0);
  return Number.isFinite(points) && points >= 0 ? points : 0;
}

function getPremiumQuizProgress() {
  try {
    var saved = JSON.parse(localStorage.getItem(premiumQuizProgressKey) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function getPremiumActivityDates() {
  try {
    var saved = JSON.parse(localStorage.getItem(premiumActivityKey) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function getPremiumCompletionHistory() {
  try {
    var saved = JSON.parse(localStorage.getItem(premiumCompletionHistoryKey) || "{}");

    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? saved
      : {};
  } catch (error) {
    return {};
  }
}

function getPremiumLocalDate(date) {
  var year = date.getFullYear();
  var month = String(date.getMonth() + 1).padStart(2, "0");
  var day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

function recordPremiumActivity(pointsToAdd) {
  var dates = getPremiumActivityDates();
  var todayKey = getPremiumLocalDate(new Date());

  if (dates.indexOf(todayKey) === -1) {
    dates.push(todayKey);
    localStorage.setItem(premiumActivityKey, JSON.stringify(dates));
  }

  if (pointsToAdd > 0) {
    localStorage.setItem(
      premiumPointsKey,
      String(getPremiumPoints() + pointsToAdd)
    );
  }
}

/* ========================================
   STAGE PROGRESS
======================================== */

function getStageLessons(stage) {
  return premiumLessons.filter(function (lesson) {
    return lesson.stage === stage;
  });
}

function getStageCompletedCount(stage) {
  var completed = getPremiumProgress();
  var count = 0;

  for (var i = 0; i < premiumLessons.length; i++) {
    if (
      premiumLessons[i].stage === stage &&
      completed.indexOf(i) !== -1
    ) {
      count++;
    }
  }

  return count;
}

function isStageUnlocked(stage) {
  if (stage === 1) {
    return true;
  }

  if (stage === 2) {
    return getStageCompletedCount(1) === 10;
  }

  return false;
}

function getLessonIndex(lesson) {
  return premiumLessons.indexOf(lesson);
}

/* ========================================
   STREAK TRACKER
======================================== */

function getPremiumStreakData() {
  var dates = getPremiumActivityDates().slice().sort();
  var uniqueDates = [];

  for (var i = 0; i < dates.length; i++) {
    if (uniqueDates.indexOf(dates[i]) === -1) {
      uniqueDates.push(dates[i]);
    }
  }

  var dateSet = new Set(uniqueDates);
  var today = new Date();
  var todayKey = getPremiumLocalDate(today);

  var yesterday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - 1
  );

  var yesterdayKey = getPremiumLocalDate(yesterday);
  var currentStreak = 0;
  var checkDate = null;

  if (dateSet.has(todayKey)) {
    checkDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  } else if (dateSet.has(yesterdayKey)) {
    checkDate = yesterday;
  }

  if (checkDate) {
    while (dateSet.has(getPremiumLocalDate(checkDate))) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
  }

  var bestStreak = 0;
  var runningStreak = 0;
  var previousDate = null;

  for (var j = 0; j < uniqueDates.length; j++) {
    var parts = uniqueDates[j].split("-");

    var activityDate = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );

    if (previousDate) {
      var difference = Math.round(
        (activityDate - previousDate) / 86400000
      );

      runningStreak = difference === 1 ? runningStreak + 1 : 1;
    } else {
      runningStreak = 1;
    }

    bestStreak = Math.max(bestStreak, runningStreak);
    previousDate = activityDate;
  }

  return {
    current: currentStreak,
    best: bestStreak,
    activityCount: uniqueDates.length
  };
}

/* ========================================
   DASHBOARD COMPONENTS
======================================== */

function getPremiumMotivation(completedCount) {
  if (completedCount === 0) {
    return {
      title: "Your learning journey starts here!",
      message: "Choose your first lesson and begin building your programming knowledge."
    };
  }

  if (completedCount < 5) {
    return {
      title: "Great start! Keep it going!",
      message: "Every completed lesson adds another skill to your programming knowledge."
    };
  }

  if (completedCount < 10) {
    return {
      title: "You're getting closer!",
      message: "Keep learning. Complete all 10 Stage 1 lessons to unlock Stage 2."
    };
  }

  if (completedCount < 20) {
    return {
      title: "Stage 2 unlocked!",
      message: "You're ready for more advanced programming concepts. Keep progressing!"
    };
  }

  return {
    title: "Outstanding achievement!",
    message: "You've completed all 20 ErrorGuide+ lessons. Keep practicing and exploring new skills!"
  };
}

function renderPremiumProgressOverview(completedCount) {
  var total = premiumLessons.length;
  var percentage = Math.round((completedCount / total) * 100);
  var motivation = getPremiumMotivation(completedCount);
  var html = "";

  html += '<div class="premium-progress-card">';
  html += '<div class="premium-progress-heading">';
  html += '<div><h2>Your Learning Progress</h2>';
  html += '<p>' + completedCount + ' of ' + total + ' lessons completed</p></div>';
  html += '<strong>' + percentage + '%</strong>';
  html += '</div>';

  html += '<div class="premium-progress-track">';
  html += '<div style="width:' + percentage + '%"></div>';
  html += '</div>';

  html += '<div class="premium-motivation">';
  html += '<h3>' + escapePremiumHTML(motivation.title) + '</h3>';
  html += '<p>' + escapePremiumHTML(motivation.message) + '</p>';
  html += '</div></div>';

  return html;
}

function renderPremiumTracker() {
  var streak = getPremiumStreakData();
  var points = getPremiumPoints();
  var html = "";

  html += '<div class="premium-progress-card premium-tracker-card">';
  html += '<div class="premium-progress-heading">';
  html += '<div><h2>Your Learning Tracker</h2>';
  html += '<p>Build a learning habit through meaningful activities.</p></div>';
  html += '<strong>' + points + ' pts</strong>';
  html += '</div>';

  html += '<div class="premium-tracker-stats">';
  html += '<div><span>🔥</span><strong>' + streak.current + '</strong><small>Current streak</small></div>';
  html += '<div><span>🏅</span><strong>' + streak.best + '</strong><small>Best streak</small></div>';
  html += '<div><span>📅</span><strong>' + streak.activityCount + '</strong><small>Active days</small></div>';
  html += '</div>';

  html += '<p class="premium-tracker-note">';
  html += 'A day counts when you answer a lesson quiz correctly or complete a lesson. ';
  html += 'Your activity is saved in this browser.';
  html += '</p></div>';

  return html;
}

function renderPremiumStreakBadges() {
  var streak = getPremiumStreakData();
  var html = '<div class="premium-badge-grid">';

  html += '<div class="premium-badge-card' +
    (streak.best >= 3 ? ' unlocked' : '') + '">';
  html += '<span>🌱</span><strong>Consistent Learner</strong>';
  html += '<p>Reach a 3-day learning streak.</p>';
  html += '<small>' + (streak.best >= 3 ? '✓ Unlocked' : 'Locked · 3 days') + '</small>';
  html += '</div>';

  html += '<div class="premium-badge-card' +
    (streak.best >= 7 ? ' unlocked' : '') + '">';
  html += '<span>🏆</span><strong>Weekly Achiever</strong>';
  html += '<p>Reach a 7-day learning streak.</p>';
  html += '<small>' + (streak.best >= 7 ? '✓ Unlocked' : 'Locked · 7 days') + '</small>';
  html += '</div>';

  html += '</div>';
  return html;
}

/* ========================================
   LESSON CARDS
======================================== */

function renderPremiumLessonCard(index, completed) {
  var lesson = premiumLessons[index];
  var isCompleted = completed.indexOf(index) !== -1;
  var html = "";

  html += '<article class="premium-lesson-card">';
  html += '<span class="premium-label">' +
    escapePremiumHTML(lesson.language) + ' • STAGE ' + lesson.stage +
    '</span>';

  if (isCompleted) {
    html += '<span class="premium-completed-label">✓ Completed</span>';
  }

  html += '<h3>' + escapePremiumHTML(lesson.title) + '</h3>';
  html += '<p>' + escapePremiumHTML(lesson.description) + '</p>';
  html += '<ul>';

  for (var i = 0; i < lesson.objectives.length; i++) {
    html += '<li>' + escapePremiumHTML(lesson.objectives[i]) + '</li>';
  }

  html += '</ul>';

  html += '<button class="premium-main-button premium-lesson-button" ';
  html += 'data-premium-action="open-lesson" data-lesson-index="' + index + '">';
  html += isCompleted ? 'Review Lesson →' : 'Start Lesson →';
  html += '</button></article>';

  return html;
}

function renderPremiumStage(stage, completed) {
  var lessons = getStageLessons(stage);
  var unlocked = isStageUnlocked(stage);
  var completedCount = getStageCompletedCount(stage);
  var html = "";

  html += '<div class="premium-section">';
  html += '<h2>Stage ' + stage + ' – ' +
    (stage === 1 ? 'Core Programming Skills' : 'Advanced Programming Skills') +
    '</h2>';

  if (!unlocked) {
    html += '<p class="premium-section-description">';
    html += '🔒 Complete all 10 Stage 1 lessons to unlock this learning stage.';
    html += '</p>';
    html += '<div class="premium-progress-track"><div style="width:0%"></div></div>';
    html += '</div>';
    return html;
  }

  html += '<p class="premium-section-description">';
  html += completedCount + ' of 10 lessons completed. ';
  html += stage === 1
    ? 'Complete this stage to unlock the advanced learning path.'
    : 'Keep learning and complete all 20 lessons.';
  html += '</p>';

  html += '<div class="premium-lesson-grid">';

  for (var i = 0; i < lessons.length; i++) {
    var index = getLessonIndex(lessons[i]);
    html += renderPremiumLessonCard(index, completed);
  }

  html += '</div></div>';

  return html;
}

/* ========================================
   RECENTLY COMPLETED LESSONS
======================================== */

function renderPremiumRecentLessons() {
  var history = getPremiumCompletionHistory();
  var completed = getPremiumProgress();
  var recentLessons = [];

  for (var i = 0; i < completed.length; i++) {
    var lessonIndex = completed[i];

    if (!premiumLessons[lessonIndex]) {
      continue;
    }

    recentLessons.push({
      index: lessonIndex,
      date: history[lessonIndex] || null
    });
  }

  recentLessons.sort(function (a, b) {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date) - new Date(a.date);
  });

  var html = '<div class="premium-section premium-recent-section">';
  html += '<h2>Recently Completed Lessons</h2>';
  html += '<p class="premium-section-description">Review the lessons you have already finished.</p>';

  if (recentLessons.length === 0) {
    html += '<div class="premium-empty-history">';
    html += '<span>📚</span><h3>No completed lessons yet</h3>';
    html += '<p>Your completed lessons will appear here.</p></div>';
  } else {
    html += '<div class="premium-recent-list">';

    var displayCount = Math.min(recentLessons.length, 5);

    for (var j = 0; j < displayCount; j++) {
      var item = recentLessons[j];
      var lesson = premiumLessons[item.index];

      html += '<div class="premium-recent-item">';
      html += '<div class="premium-recent-icon">✓</div>';
      html += '<div class="premium-recent-details">';
      html += '<strong>' + escapePremiumHTML(lesson.title) + '</strong>';

      if (item.date) {
        var completionDate = new Date(item.date);

        if (!isNaN(completionDate.getTime())) {
          html += '<small>Completed on ' +
            escapePremiumHTML(completionDate.toLocaleString()) +
            '</small>';
        } else {
          html += '<small>Previously completed</small>';
        }
      } else {
        html += '<small>Previously completed</small>';
      }

      html += '</div>';
      html += '<button class="premium-review-button" data-premium-action="open-lesson" data-lesson-index="' + item.index + '">Review</button>';
      html += '</div>';
    }

    html += '</div>';
  }

  html += '</div>';
  return html;
}

/* ========================================
   CERTIFICATE OF COMPLETION
======================================== */

function getPremiumCertificateDate() {
  var history = getPremiumCompletionHistory();
  var latestDate = null;

  for (var i = 0; i < premiumLessons.length; i++) {
    if (history[i]) {
      var lessonDate = new Date(history[i]);

      if (!isNaN(lessonDate.getTime())) {
        if (!latestDate || lessonDate > latestDate) {
          latestDate = lessonDate;
        }
      }
    }
  }

  if (!latestDate) {
    latestDate = new Date();
  }

  return latestDate.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function renderPremiumCertificate() {
  var completed = getPremiumProgress();

  if (completed.length < premiumLessons.length) {
    return "";
  }

  var savedName = localStorage.getItem(premiumCertificateNameKey) || "";
  var generated = localStorage.getItem(premiumCertificateGeneratedKey) === "true";
  var html = "";

  html += '<div class="premium-section premium-certificate-section">';
  html += '<h2>Certificate of Completion</h2>';
  html += '<p class="premium-section-description">';
  html += 'You have completed all 20 ErrorGuide+ lessons. ';
  html += 'Your certificate is ready to be personalized.';
  html += '</p>';

  if (!generated) {
    html += '<div class="premium-certificate-form">';
    html += '<label for="premium-certificate-name">Enter the name you want displayed on your certificate:</label>';
    html += '<input type="text" id="premium-certificate-name" maxlength="60" ';
    html += 'placeholder="Enter your name" value="' + escapePremiumHTML(savedName) + '">';
    html += '<button class="premium-main-button" data-premium-action="generate-certificate">';
    html += 'Generate My Certificate</button>';
    html += '</div>';
  } else {
    html += '<div class="premium-certificate" id="premium-certificate-print">';
    html += '<div class="premium-certificate-inner">';
    html += '<span class="premium-certificate-brand">ERRORGUIDE+</span>';
    html += '<div class="premium-certificate-line"></div>';
    html += '<p class="premium-certificate-small">CERTIFICATE OF COMPLETION</p>';
    html += '<h2>Certificate of Achievement</h2>';
    html += '<p class="premium-certificate-intro">This certificate is proudly presented to</p>';
    html += '<h1 class="premium-certificate-student">' + escapePremiumHTML(savedName) + '</h1>';
    html += '<p class="premium-certificate-description">';
    html += 'for successfully completing all 20 lessons in the ErrorGuide+ learning program, ';
    html += 'covering core and advanced C# and Java programming concepts.';
    html += '</p>';

    html += '<div class="premium-certificate-lessons">';
    html += '<strong>COMPLETED LEARNING STAGES</strong>';
    html += '<ul>';
    html += '<li>Stage 1 – Core Programming Skills</li>';
    html += '<li>Stage 2 – Advanced Programming Skills</li>';
    html += '</ul></div>';

    html += '<p class="premium-certificate-date">Date of Completion: ';
    html += escapePremiumHTML(getPremiumCertificateDate());
    html += '</p>';

    html += '<div class="premium-certificate-footer">';
    html += '<div class="premium-certificate-signature">';
    html += '<span>________________________</span>';
    html += '<small>ERRORGUIDE+ LEARNING PROGRAM</small>';
    html += '</div></div>';

    html += '<p class="premium-certificate-note">Awarded for completing the ErrorGuide+ demonstration learning program.</p>';
    html += '</div></div>';

    html += '<div class="premium-certificate-actions">';
    html += '<button class="premium-main-button" data-premium-action="print-certificate">Print / Save as PDF</button>';
    html += '<button class="premium-review-button" data-premium-action="edit-certificate-name">Change Name</button>';
    html += '</div>';
  }

  html += '</div>';
  return html;
}

/* ========================================
   CODING CHALLENGES
======================================== */

function renderChallengeCard(lesson, index) {
  var challenge = lesson.challenge;
  var html = "";

  html += '<article class="premium-lesson-card premium-challenge-card">';
  html += '<span class="premium-label">' +
    escapePremiumHTML(lesson.language) + ' • CHALLENGE ' +
    (index + 1) + '</span>';

  html += '<h3>' + escapePremiumHTML(lesson.title) + '</h3>';
  html += '<p>' + escapePremiumHTML(challenge.prompt) + '</p>';

  html += '<pre><code>' + escapePremiumHTML(challenge.starter) + '</code></pre>';

  html += '<button class="premium-main-button" data-premium-action="reveal-challenge">';
  html += 'Reveal Sample Solution</button>';

  html += '<div class="premium-answer" hidden>';
  html += '<strong>Sample Solution</strong>';
  html += '<pre><code>' + escapePremiumHTML(challenge.solution) + '</code></pre>';
  html += '<p>' + escapePremiumHTML(challenge.explanation) + '</p>';
  html += '</div>';

  html += '</article>';

  return html;
}

function renderPremiumChallengeGroup(stage, language) {
  var unlocked = isStageUnlocked(stage);
  var lessons = getStageLessons(stage).filter(function (lesson) {
    return lesson.language === language;
  });

  var html = "";

  html += '<div class="premium-section">';
  html += '<h3>' + escapePremiumHTML(language) + ' Coding Challenges</h3>';

  if (!unlocked) {
    html += '<p class="premium-section-description">';
    html += '🔒 Complete all 10 Stage 1 lessons to unlock Stage 2 challenges.';
    html += '</p></div>';
    return html;
  }

  html += '<p class="premium-section-description">';
  html += 'Practice the concepts from your ' + escapePremiumHTML(language) + ' lessons.';
  html += '</p>';

  html += '<div class="premium-lesson-grid">';

  for (var i = 0; i < lessons.length; i++) {
    html += renderChallengeCard(lessons[i], i);
  }

  html += '</div></div>';

  return html;
}

function renderPremiumChallenges() {
  var html = "";

  html += '<div class="premium-section">';
  html += '<h2>Premium Coding Challenges</h2>';
  html += '<p class="premium-section-description">';
  html += 'Practice your programming skills with challenges separated by language and learning stage.';
  html += '</p></div>';

  html += '<div class="premium-section">';
  html += '<h2>Stage 1 – Core Programming Challenges</h2>';
  html += '<p class="premium-section-description">5 Java challenges and 5 C# challenges.</p>';
  html += '</div>';

  html += renderPremiumChallengeGroup(1, "Java");
  html += renderPremiumChallengeGroup(1, "C#");

  html += '<div class="premium-section">';
  html += '<h2>Stage 2 – Advanced Programming Challenges</h2>';

  if (!isStageUnlocked(2)) {
    html += '<p class="premium-section-description">';
    html += '🔒 Locked. Complete all 10 Stage 1 lessons to unlock these additional challenges.';
    html += '</p></div>';
  } else {
    html += '<p class="premium-section-description">5 advanced Java challenges and 5 advanced C# challenges.</p>';
    html += '</div>';

    html += renderPremiumChallengeGroup(2, "Java");
    html += renderPremiumChallengeGroup(2, "C#");
  }

  return html;
}

/* ========================================
   ACHIEVEMENTS
======================================== */

function renderPremiumAchievements(completedCount) {
  var html = "";

  html += '<div class="premium-section">';
  html += '<h2>Your Learning Achievements</h2>';

  html += '<div class="premium-achievement">';
  html += '<span>✦</span><div><strong>Premium Member</strong>';
  html += '<p>You activated the ErrorGuide+ demo subscription.</p></div></div>';

  if (completedCount >= 10) {
    html += '<div class="premium-achievement">';
    html += '<span>🌟</span><div><strong>Stage 1 Graduate</strong>';
    html += '<p>You completed all 10 core programming lessons and unlocked Stage 2.</p></div></div>';
  }

  if (completedCount === 20) {
    html += '<div class="premium-achievement">';
    html += '<span>🏆</span><div><strong>Advanced Learning Champion</strong>';
    html += '<p>You completed all 20 ErrorGuide+ lessons!</p></div></div>';
  }

  html += '<h3 class="premium-badge-heading">Streak Rewards</h3>';
  html += renderPremiumStreakBadges();
  html += '</div>';

  return html;
}

/* ========================================
   CREATE PREMIUM PAGE
======================================== */

function createPremiumPage() {
  if (document.getElementById("page-premium")) {
    return;
  }

  var page = document.createElement("section");
  page.id = "page-premium";
  page.className = "page";

  var main = document.querySelector("main") || document.body;
  main.appendChild(page);
}

/* ========================================
   RENDER PREMIUM DASHBOARD
======================================== */

function renderPremiumPage() {
  createPremiumPage();

  var page = document.getElementById("page-premium");
  var html = "";

  if (!isPremiumActive()) {
    currentPremiumLesson = null;

    html += '<div class="premium-wrap">';
    html += '<div class="premium-hero">';
    html += '<span class="premium-label">✦ INTRODUCING ERRORGUIDE+</span>';
    html += '<h1>Take Your Programming Skills Further.</h1>';
    html += '<p>Explore 20 organized Java and C# lessons, separate coding challenges, and a progressive learning path.</p>';
    html += '<a href="#premium" class="premium-main-button" data-premium-action="activate">Explore Premium</a>';
    html += '</div>';

    html += '<div class="premium-section">';
    html += '<h2>What You Get with ErrorGuide+</h2>';
    html += '<div class="premium-benefits">';

    html += '<div class="premium-benefit-card"><span>✦</span><h3>20 Learning Lessons</h3>';
    html += '<p>Explore 10 core and 10 advanced lessons across Java and C#.</p></div>';

    html += '<div class="premium-benefit-card"><span>⌘</span><h3>Separate Coding Challenges</h3>';
    html += '<p>Practice with language-specific coding activities.</p></div>';

    html += '<div class="premium-benefit-card"><span>↗</span><h3>Progressive Learning</h3>';
    html += '<p>Unlock advanced topics after completing the core lessons.</p></div>';

    html += '</div></div>';

    html += '<div class="premium-subscription">';
    html += '<span class="premium-label">PREMIUM MEMBERSHIP</span>';
    html += '<h2>Unlock Your Learning Potential</h2>';
    html += '<p>Access additional learning materials and challenges through ErrorGuide+.</p>';
    html += '<p class="premium-price">Subscription pricing to be finalized</p>';
    html += '<button class="premium-main-button" data-premium-action="activate">Activate Demo Subscription</button>';
    html += '<small>This is a demonstration only. No real payment will be collected.</small>';
    html += '</div></div>';

    page.innerHTML = html;
    return;
  }

  var completed = getPremiumProgress();
  var completedCount = completed.length;

  html += '<div class="premium-wrap">';

  if (currentPremiumLesson !== null) {
    html += renderPremiumLesson(currentPremiumLesson, completed);
    html += '</div>';
    page.innerHTML = html;
    return;
  }

  html += '<div class="premium-dashboard">';
  html += '<span class="premium-label">✦ ERRORGUIDE+ MEMBER</span>';
  html += '<h1>Welcome to Your Premium Learning Space!</h1>';
  html += '<p>Continue exploring Java and C# programming topics.</p>';
  html += '<span class="premium-active-status">✓ Demo subscription active</span>';
  html += '</div>';

  html += renderPremiumProgressOverview(completedCount);
  html += renderPremiumTracker();

  html += renderPremiumStage(1, completed);
  html += renderPremiumStage(2, completed);

  html += renderPremiumRecentLessons();

  if (completedCount === premiumLessons.length) {
    html += renderPremiumCertificate();
  }

  html += renderPremiumChallenges();
  html += renderPremiumAchievements(completedCount);

  html += '<button class="premium-reset-button" data-premium-action="reset">Reset Demo Subscription</button>';
  html += '</div>';

  page.innerHTML = html;
}

/* ========================================
   RENDER INDIVIDUAL LESSON
======================================== */

function renderPremiumLesson(index, completed) {
  var lesson = premiumLessons[index];

  if (!lesson || !isStageUnlocked(lesson.stage)) {
    currentPremiumLesson = null;
    return "";
  }

  var isCompleted = completed.indexOf(index) !== -1;
  var html = "";

  html += '<div class="premium-lesson-page">';
  html += '<button class="premium-back-button" data-premium-action="back-to-lessons">← Back to learning materials</button>';

  html += '<div class="premium-lesson-header">';
  html += '<span class="premium-label">ERRORGUIDE+ • ' +
    escapePremiumHTML(lesson.language) + ' • STAGE ' + lesson.stage +
    '</span>';
  html += '<h1>' + escapePremiumHTML(lesson.title) + '</h1>';
  html += '<p>' + escapePremiumHTML(lesson.description) + '</p>';

  if (isCompleted) {
    html += '<span class="premium-completed-label">✓ Lesson completed</span>';
  }

  html += '</div>';

  html += '<div class="premium-content-card">';
  html += '<h2>Learning Objectives</h2>';
  html += '<p>After completing this lesson, you should be able to:</p><ul>';

  for (var i = 0; i < lesson.objectives.length; i++) {
    html += '<li>' + escapePremiumHTML(lesson.objectives[i]) + '</li>';
  }

  html += '</ul></div>';

  for (var j = 0; j < lesson.sections.length; j++) {
    var section = lesson.sections[j];

    html += '<div class="premium-content-card">';
    html += '<h2>' + escapePremiumHTML(section.title) + '</h2>';
    html += '<p>' + escapePremiumHTML(section.explanation) + '</p>';

    html += '<div class="premium-code-example">';
    html += '<h3>' + escapePremiumHTML(lesson.language) + ' Example</h3>';
    html += '<pre><code>' + escapePremiumHTML(section.code) + '</code></pre>';
    html += '</div>';

    html += '<div class="premium-takeaway"><strong>Key takeaway</strong>';
    html += '<p>' + escapePremiumHTML(section.takeaway) + '</p></div>';
    html += '</div>';
  }

  /* Knowledge Check */

  html += '<div class="premium-content-card premium-quiz-card">';
  html += '<span class="premium-label">✦ KNOWLEDGE CHECK</span>';
  html += '<h2>Test What You Learned</h2>';
  html += '<p>' + escapePremiumHTML(lesson.question) + '</p>';

  for (var k = 0; k < lesson.options.length; k++) {
    html += '<label class="premium-quiz-option">';
    html += '<input type="radio" name="premium-quiz" value="' + k + '">';
    html += '<span>' + escapePremiumHTML(lesson.options[k]) + '</span>';
    html += '</label>';
  }

  html += '<button class="premium-main-button" data-premium-action="submit-quiz" data-lesson-index="' + index + '">Check My Answer</button>';
  html += '<div class="premium-quiz-result" hidden></div>';
  html += '</div>';

  /* Completion */

  html += '<div class="premium-finish-card">';

  if (isCompleted) {
    html += '<h2>Lesson completed!</h2>';
    html += '<p>You can revisit this lesson whenever you want.</p>';
  } else {
    html += '<h2>Finished learning?</h2>';
    html += '<p>Mark this lesson as completed after reviewing the material and answering the knowledge check.</p>';
    html += '<button class="premium-main-button" data-premium-action="complete-lesson" data-lesson-index="' + index + '">Mark Lesson as Completed ✓</button>';
  }

  html += '</div></div>';

  return html;
}

/* ========================================
   BUTTON ACTIONS
======================================== */

document.addEventListener("click", function (event) {
  var actionButton = event.target.closest("[data-premium-action]");

  if (!actionButton) {
    return;
  }

  var action = actionButton.getAttribute("data-premium-action");

  /* Activate demo subscription */

  if (action === "activate") {
    localStorage.setItem(premiumStorageKey, "true");
    currentPremiumLesson = null;
    renderPremiumPage();
  }

  /* Reset subscription and progress */

  if (action === "reset") {
    var confirmReset = confirm(
      "Are you sure you want to reset your ErrorGuide+ demo progress?"
    );

    if (!confirmReset) {
      return;
    }

    localStorage.removeItem(premiumStorageKey);
    localStorage.removeItem(premiumProgressKey);
    localStorage.removeItem(premiumPointsKey);
    localStorage.removeItem(premiumQuizProgressKey);
    localStorage.removeItem(premiumActivityKey);
    localStorage.removeItem(premiumCompletionHistoryKey);
    localStorage.removeItem(premiumCertificateNameKey);
    localStorage.removeItem(premiumCertificateGeneratedKey);

    currentPremiumLesson = null;
    renderPremiumPage();
  }

  /* Open lesson */

  if (action === "open-lesson") {
    var lessonIndex = Number(
      actionButton.getAttribute("data-lesson-index")
    );

    if (!premiumLessons[lessonIndex] ||
        !isStageUnlocked(premiumLessons[lessonIndex].stage)) {
      alert("Complete the previous learning stage to unlock this lesson.");
      return;
    }

    currentPremiumLesson = lessonIndex;
    renderPremiumPage();
    window.scrollTo(0, 0);
  }

  /* Return to dashboard */

  if (action === "back-to-lessons") {
    currentPremiumLesson = null;
    renderPremiumPage();
    window.scrollTo(0, 0);
  }

  /* Reveal coding challenge solution */

  if (action === "reveal-challenge") {
    var challengeAnswer = actionButton.nextElementSibling;

    if (challengeAnswer) {
      challengeAnswer.hidden = !challengeAnswer.hidden;
      actionButton.textContent = challengeAnswer.hidden
        ? "Reveal Sample Solution"
        : "Hide Sample Solution";
    }
  }

  /* Submit lesson quiz */

  if (action === "submit-quiz") {
    var quizLessonIndex = Number(
      actionButton.getAttribute("data-lesson-index")
    );

    var quizLesson = premiumLessons[quizLessonIndex];

    if (!quizLesson) {
      return;
    }

    var selected = document.querySelector(
      'input[name="premium-quiz"]:checked'
    );

    var result = actionButton.nextElementSibling;

    if (!selected) {
      result.hidden = false;
      result.textContent = "Please choose an answer first.";
      result.className = "premium-quiz-result warning";
      return;
    }

    result.hidden = false;

    if (Number(selected.value) === quizLesson.answer) {
      var quizProgress = getPremiumQuizProgress();
      var earnedQuizPoints = false;

      if (quizProgress.indexOf(quizLessonIndex) === -1) {
        quizProgress.push(quizLessonIndex);

        localStorage.setItem(
          premiumQuizProgressKey,
          JSON.stringify(quizProgress)
        );

        recordPremiumActivity(10);
        earnedQuizPoints = true;
      } else {
        recordPremiumActivity(0);
      }

      result.textContent = "Correct! " + quizLesson.explanation +
        (earnedQuizPoints
          ? " You earned 10 learning points!"
          : " This quiz was already counted toward your points.");

      result.className = "premium-quiz-result correct";
    } else {
      result.textContent = "Not quite. Review the lesson and try again. " +
        quizLesson.explanation;
      result.className = "premium-quiz-result incorrect";
    }
  }

  /* Complete lesson */

  if (action === "complete-lesson") {
    var index = Number(
      actionButton.getAttribute("data-lesson-index")
    );

    var lessonToComplete = premiumLessons[index];

    if (!lessonToComplete || !isStageUnlocked(lessonToComplete.stage)) {
      alert("This lesson is currently locked.");
      return;
    }

    var progress = getPremiumProgress();

    if (progress.indexOf(index) === -1) {
      progress.push(index);

      localStorage.setItem(
        premiumProgressKey,
        JSON.stringify(progress)
      );

      var history = getPremiumCompletionHistory();
      history[index] = new Date().toISOString();

      localStorage.setItem(
        premiumCompletionHistoryKey,
        JSON.stringify(history)
      );

      recordPremiumActivity(50);
    } else {
      recordPremiumActivity(0);
    }

    currentPremiumLesson = null;
    renderPremiumPage();
    window.scrollTo(0, 0);
  }

  /* Generate certificate */

  if (action === "generate-certificate") {
    var completed = getPremiumProgress();

    if (completed.length < premiumLessons.length) {
      alert("Complete all 20 lessons before generating your certificate.");
      return;
    }

    var nameInput = document.getElementById("premium-certificate-name");
    var studentName = nameInput ? nameInput.value.trim() : "";

    if (!studentName) {
      alert("Please enter the name you want displayed on your certificate.");
      return;
    }

    localStorage.setItem(premiumCertificateNameKey, studentName);
    localStorage.setItem(premiumCertificateGeneratedKey, "true");

    renderPremiumPage();
    window.scrollTo(0, 0);
  }

  /* Change certificate name */

  if (action === "edit-certificate-name") {
    localStorage.removeItem(premiumCertificateGeneratedKey);
    renderPremiumPage();
    window.scrollTo(0, 0);
  }

  /* Print certificate */

  if (action === "print-certificate") {
    window.print();
  }
});

/* ========================================
   INITIALIZE PREMIUM PAGE
======================================== */

createPremiumPage();