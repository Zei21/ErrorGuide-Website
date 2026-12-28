
var guides = [
  {
    "id": "java-missing-semicolon",
    "title": "Missing Semicolon",
    "min": 3,
    "icon": ";",
    "tone": "blue",
    "cats": ["syntax", "java"],
    "short": "A missing semicolon prevents a Java statement from compiling.",
    "tag": "Java · Syntax",
    "os": "Java",
    "full": "Missing Semicolon",
    "intro": "Java statements such as variable declarations and print commands usually end with a semicolon (;). Leaving it out causes a syntax error.",
    "calloutTitle": "⚠ Syntax Error",
    "calloutText": "The first statement is missing the required semicolon; the corrected program displays 17.",
    "incorrect": "int age = 17\nSystem.out.println(age);",
    "correct": "int age = 17;\nSystem.out.println(age);",
    "steps": [
      {"title": "Find the statement highlighted by the compiler.", "desc": "Check the line reported by the compiler."},
      {"title": "Add the missing semicolon.", "desc": "Put ; after 17."},
      {"title": "Compile and run again.", "desc": "Confirm that the program displays 17."}
    ]
  },
  {
    "id": "java-variable-case",
    "title": "Incorrect Variable Name",
    "min": 3,
    "icon": "Aa",
    "tone": "blue",
    "cats": ["syntax", "java"],
    "short": "Using the wrong capitalization causes a cannot find symbol error.",
    "tag": "Java · Syntax",
    "os": "Java",
    "full": "Incorrect Variable Name (Case Sensitivity)",
    "intro": "Java treats uppercase and lowercase letters as different. Referring to studentage instead of studentAge causes a cannot find symbol error.",
    "calloutTitle": "⚠ Cannot Find Symbol",
    "calloutText": "The name in the print statement must match the declared variable exactly.",
    "incorrect": "int studentAge = 17;\nSystem.out.println(studentage);",
    "correct": "int studentAge = 17;\nSystem.out.println(studentAge);",
    "steps": [
      {"title": "Check how the variable was declared.", "desc": "Look at the original variable name."},
      {"title": "Match the spelling and capitalization.", "desc": "Use studentAge exactly."},
      {"title": "Compile and check the output.", "desc": "The program should display 17."}
    ]
  },
  {
    "id": "java-data-types",
    "title": "Incompatible Data Types",
    "min": 3,
    "icon": "10",
    "tone": "yellow",
    "cats": ["syntax", "java"],
    "short": "A text value cannot be assigned directly to an int variable.",
    "tag": "Java · Compilation",
    "os": "Java",
    "full": "Incompatible Data Types",
    "intro": "A text value in quotation marks cannot be assigned directly to a variable declared as int. Java reports a type mismatch during compilation.",
    "calloutTitle": "⚠ Type Mismatch",
    "calloutText": "\"10\" is a String, while 10 is an integer suitable for this calculation.",
    "incorrect": "int number = \"10\";\nSystem.out.println(number + 5);",
    "correct": "int number = 10;\nSystem.out.println(number + 5);",
    "steps": [
      {"title": "Identify the declared data type.", "desc": "The variable is declared as int."},
      {"title": "Remove the quotation marks.", "desc": "Use 10 as an integer."},
      {"title": "Run the program.", "desc": "The calculation should display 15."}
    ]
  },
  {
    "id": "java-closing-brace",
    "title": "Missing Closing Brace",
    "min": 3,
    "icon": "}",
    "tone": "blue",
    "cats": ["syntax", "java"],
    "short": "An unmatched curly brace prevents the Java program from compiling.",
    "tag": "Java · Syntax",
    "os": "Java",
    "full": "Missing Closing Brace",
    "intro": "Curly braces { and } group statements in conditions, loops, and methods. An unmatched brace prevents the program from compiling.",
    "calloutTitle": "⚠ Missing Brace",
    "calloutText": "The closing brace marks the end of the if block.",
    "incorrect": "int score = 80;\nif (score >= 75) {\n    System.out.println(\"Passed\");",
    "correct": "int score = 80;\nif (score >= 75) {\n    System.out.println(\"Passed\");\n}",
    "steps": [
      {"title": "Locate the opening brace.", "desc": "Find the { after the if condition."},
      {"title": "Add the closing brace.", "desc": "Put } after the print statement."},
      {"title": "Check the brace pair.", "desc": "Compile again after confirming the braces match."}
    ]
  },
  {
    "id": "java-comparison",
    "title": "Incorrect Comparison Operator",
    "min": 3,
    "icon": ">=",
    "tone": "yellow",
    "cats": ["logic", "java"],
    "short": "Using > instead of >= excludes the boundary value 18.",
    "tag": "Java · Logic",
    "os": "Java",
    "full": "Incorrect Comparison Operator",
    "intro": "Using > instead of >= excludes the boundary value. If students aged 18 and above are eligible, age 18 must be included.",
    "calloutTitle": "◎ Logic Error",
    "calloutText": "The incorrect condition checks only for ages greater than 18, not equal to 18.",
    "incorrect": "int age = 18;\nif (age > 18) {\n    System.out.println(\"Eligible\");\n} else {\n    System.out.println(\"Not eligible\");\n}",
    "correct": "int age = 18;\nif (age >= 18) {\n    System.out.println(\"Eligible\");\n} else {\n    System.out.println(\"Not eligible\");\n}",
    "output": "Incorrect: Not eligible  |  Correct: Eligible",
    "steps": [
      {"title": "Confirm the rule.", "desc": "Age must be at least 18."},
      {"title": "Change > to >=.", "desc": "This includes the value 18."},
      {"title": "Test using age 18.", "desc": "Check that the output is Eligible."}
    ]
  },
  {
    "id": "java-math-formula",
    "title": "Incorrect Mathematical Formula",
    "min": 3,
    "icon": "×",
    "tone": "yellow",
    "cats": ["logic", "java"],
    "short": "The program runs but uses the wrong arithmetic operator for area.",
    "tag": "Java · Logic",
    "os": "Java",
    "full": "Incorrect Mathematical Formula",
    "intro": "A program can run without an error but calculate a wrong answer if the incorrect arithmetic operator is used.",
    "calloutTitle": "◎ Wrong Result",
    "calloutText": "The program incorrectly adds the measurements instead of multiplying them.",
    "incorrect": "int length = 5;\nint width = 3;\nint area = length + width;\nSystem.out.println(area);",
    "correct": "int length = 5;\nint width = 3;\nint area = length * width;\nSystem.out.println(area);",
    "output": "Incorrect: 8  |  Correct: 15",
    "steps": [
      {"title": "Review the correct formula.", "desc": "Area = length × width."},
      {"title": "Replace + with *.", "desc": "Use multiplication for the area."},
      {"title": "Run the program.", "desc": "Check that the answer is 15."}
    ]
  },
  {
    "id": "java-loop-condition",
    "title": "Incorrect Loop Condition",
    "min": 3,
    "icon": "↻",
    "tone": "blue",
    "cats": ["logic", "java"],
    "short": "An off-by-one loop stops before the intended number 5.",
    "tag": "Java · Logic",
    "os": "Java",
    "full": "Incorrect Loop Condition (Off-by-One Error)",
    "intro": "A loop that uses < 5 stops before 5, even when the intended output includes the number 5.",
    "calloutTitle": "◎ Off-by-One Error",
    "calloutText": "The loop excludes 5 when it checks i < 5, but includes 5 when it checks i <= 5.",
    "incorrect": "for (int i = 1; i < 5; i++) {\n    System.out.print(i + \" \");\n}",
    "correct": "for (int i = 1; i <= 5; i++) {\n    System.out.print(i + \" \");\n}",
    "output": "Incorrect: 1 2 3 4  |  Correct: 1 2 3 4 5",
    "steps": [
      {"title": "Identify the intended numbers.", "desc": "The intended output is 1 through 5."},
      {"title": "Change < 5 to <= 5.", "desc": "This includes 5 in the loop."},
      {"title": "Test the loop.", "desc": "Confirm that 5 is printed."}
    ]
  },
  {
    "id": "csharp-missing-semicolon",
    "title": "Missing Semicolon",
    "min": 3,
    "icon": ";",
    "tone": "blue",
    "cats": ["csharp", "syntax"],
    "short": "A missing semicolon prevents a C# statement from compiling.",
    "tag": "C# · Syntax",
    "os": "C#",
    "full": "Missing Semicolon",
    "intro": "Most C# statements, including variable declarations and Console.WriteLine calls, need a semicolon (;).",
    "calloutTitle": "⚠ Syntax Error",
    "calloutText": "The variable declaration is missing its statement terminator; the corrected code displays 17.",
    "incorrect": "int age = 17\nConsole.WriteLine(age);",
    "correct": "int age = 17;\nConsole.WriteLine(age);",
    "steps": [
      {"title": "Locate the highlighted statement.", "desc": "Check the line reported by the compiler."},
      {"title": "Add the semicolon.", "desc": "Put ; after 17."},
      {"title": "Build and run again.", "desc": "Confirm that the program displays 17."}
    ]
  },
  {
    "id": "csharp-variable-case",
    "title": "Incorrect Variable Name",
    "min": 3,
    "icon": "Aa",
    "tone": "blue",
    "cats": ["csharp", "syntax"],
    "short": "Using the wrong capitalization causes a variable-name error.",
    "tag": "C# · Syntax",
    "os": "C#",
    "full": "Incorrect Variable Name (Case Sensitivity)",
    "intro": "A variable must be used with the same name and capitalization as its declaration.",
    "calloutTitle": "⚠ Name Error",
    "calloutText": "studentAge and studentage are different names.",
    "incorrect": "int studentAge = 17;\nConsole.WriteLine(studentage);",
    "correct": "int studentAge = 17;\nConsole.WriteLine(studentAge);",
    "steps": [
      {"title": "Compare the declaration and usage.", "desc": "Check the exact variable name."},
      {"title": "Match the capitalization.", "desc": "Change studentage to studentAge."},
      {"title": "Build again.", "desc": "Check that the output is 17."}
    ]
  },
  {
    "id": "csharp-data-type",
    "title": "Incompatible Data Type",
    "min": 3,
    "icon": "10",
    "tone": "yellow",
    "cats": ["csharp", "syntax"],
    "short": "Text in quotation marks cannot be assigned directly to an int variable.",
    "tag": "C# · Compilation",
    "os": "C#",
    "full": "Incompatible Data Type",
    "intro": "An int variable stores a whole number, but a value in quotation marks is text (string).",
    "calloutTitle": "⚠ Type Mismatch",
    "calloutText": "The first assignment tries to store text in an integer variable.",
    "incorrect": "int number = \"10\";\nConsole.WriteLine(number + 5);",
    "correct": "int number = 10;\nConsole.WriteLine(number + 5);",
    "steps": [
      {"title": "Check the data type.", "desc": "The variable is declared as int."},
      {"title": "Remove quotation marks.", "desc": "Use 10 as an integer."},
      {"title": "Build and confirm.", "desc": "The result should be 15."}
    ]
  },
  {
    "id": "csharp-closing-brace",
    "title": "Missing Closing Brace",
    "min": 3,
    "icon": "}",
    "tone": "blue",
    "cats": ["csharp", "syntax"],
    "short": "An unmatched curly brace causes a C# syntax error.",
    "tag": "C# · Syntax",
    "os": "C#",
    "full": "Missing Closing Brace",
    "intro": "A conditional block opened with { must also be closed with }. Missing braces cause syntax errors.",
    "calloutTitle": "⚠ Missing Brace",
    "calloutText": "The closing brace marks the end of the if block.",
    "incorrect": "int score = 80;\nif (score >= 75) {\n    Console.WriteLine(\"Passed\");",
    "correct": "int score = 80;\nif (score >= 75) {\n    Console.WriteLine(\"Passed\");\n}",
    "steps": [
      {"title": "Find the opening brace.", "desc": "Locate the { after if."},
      {"title": "Add the matching brace.", "desc": "Put } after the print statement."},
      {"title": "Build again.", "desc": "Verify that Passed appears."}
    ]
  },
  {
    "id": "csharp-missing-return",
    "title": "Missing Return Value in a Method",
    "min": 4,
    "icon": "↩",
    "tone": "blue",
    "cats": ["csharp", "syntax"],
    "short": "A method declared with a return type must return a suitable value.",
    "tag": "C# · Methods",
    "os": "C#",
    "full": "Missing Return Value in a Method",
    "intro": "A method declared with a return type such as int must return a suitable value along every required path.",
    "calloutTitle": "⚠ Missing Return",
    "calloutText": "The method promises an integer result, so it needs to return total.",
    "incorrect": "class Program {\n   static int Add(int a, int b) {\n     int total = a + b;\n   }\n   static void Main() {\n     Console.WriteLine(Add(2, 3));\n   }\n}",
    "correct": "class Program {\n   static int Add(int a, int b) {\n     int total = a + b;\n     return total;\n   }\n   static void Main() {\n     Console.WriteLine(Add(2, 3));\n   }\n}",
    "output": "5",
    "steps": [
      {"title": "Check the method return type.", "desc": "The method is declared as int."},
      {"title": "Add the return statement.", "desc": "Put return total; before the closing brace."},
      {"title": "Run the program.", "desc": "Verify the result is 5."}
    ]
  },
  {
    "id": "csharp-private-field",
    "title": "Accessing a Private Field from Another Class",
    "min": 4,
    "icon": "🔒",
    "tone": "yellow",
    "cats": ["csharp", "syntax"],
    "short": "A private field cannot be accessed directly from another class.",
    "tag": "C# · Classes",
    "os": "C#",
    "full": "Accessing a Private Field from Another Class",
    "intro": "A private field cannot be accessed directly from another class. It can be exposed through an allowed method or property.",
    "calloutTitle": "⚠ Access Modifier Error",
    "calloutText": "Use a public method to read the private field instead of accessing it directly.",
    "incorrect": "class Student {\n   private int score = 90;\n}\nclass Program {\n   static void Main() {\n     Student s = new Student();\n     Console.WriteLine(s.score);\n   }\n}",
    "correct": "class Student {\n   private int score = 90;\n   public int GetScore() { return score; }\n}\nclass Program {\n   static void Main() {\n     Student s = new Student();\n     Console.WriteLine(s.GetScore());\n   }\n}",
    "output": "90",
    "steps": [
      {"title": "Identify the private field.", "desc": "Find the field another class is trying to read."},
      {"title": "Create an allowed method.", "desc": "Use a public method that returns the field."},
      {"title": "Call the method.", "desc": "Use s.GetScore() and check for 90."}
    ]
  },
  {
    "id": "csharp-interface-method",
    "title": "Missing Interface Method Implementation",
    "min": 4,
    "icon": "I",
    "tone": "blue",
    "cats": ["csharp", "syntax"],
    "short": "A class implementing an interface must provide its required members.",
    "tag": "C# · Interfaces",
    "os": "C#",
    "full": "Missing Interface Method Implementation",
    "intro": "A regular class that implements an interface must provide the required interface members.",
    "calloutTitle": "⚠ Interface Error",
    "calloutText": "Student must implement SayHello because it is required by IGreet.",
    "incorrect": "interface IGreet { void SayHello(); }\nclass Student : IGreet { }\nclass Program {\n   static void Main() { }\n}",
    "correct": "interface IGreet { void SayHello(); }\nclass Student : IGreet {\n   public void SayHello() {\n     Console.WriteLine(\"Hello!\");\n   }\n}\nclass Program {\n   static void Main() {\n     new Student().SayHello();\n   }\n}",
    "output": "Hello!",
    "steps": [
      {"title": "Read the interface members.", "desc": "Check what IGreet requires."},
      {"title": "Add the required method.", "desc": "Implement public SayHello in Student."},
      {"title": "Build and run.", "desc": "Confirm Hello! appears."}
    ]
  },
  {
    "id": "csharp-static-instance",
    "title": "Calling an Instance Method from Static Main",
    "min": 4,
    "icon": "S",
    "tone": "yellow",
    "cats": ["csharp", "syntax"],
    "short": "A non-static method cannot be called directly from static Main without an object.",
    "tag": "C# · Methods",
    "os": "C#",
    "full": "Calling an Instance Method from Static Main",
    "intro": "A non-static method belongs to an object. Static Main cannot call it directly without an object.",
    "calloutTitle": "⚠ Static Context Error",
    "calloutText": "Making ShowMessage static allows it to be called directly from static Main for this example.",
    "incorrect": "class Program {\n   static void Main() {\n     ShowMessage();\n   }\n   void ShowMessage() {\n     Console.WriteLine(\"Hello\");\n   }\n}",
    "correct": "class Program {\n   static void Main() {\n     ShowMessage();\n   }\n   static void ShowMessage() {\n     Console.WriteLine(\"Hello\");\n   }\n}",
    "output": "Hello",
    "steps": [
      {"title": "Check both methods.", "desc": "See whether Main and ShowMessage are static."},
      {"title": "Add static for this example.", "desc": "Make ShowMessage static."},
      {"title": "Build and confirm.", "desc": "Check that Hello is printed."}
    ]
  },
  {
    "id": "csharp-comparison",
    "title": "Incorrect Comparison Operator",
    "min": 3,
    "icon": ">=",
    "tone": "yellow",
    "cats": ["csharp", "logic"],
    "short": "Using > instead of >= excludes the boundary value 18.",
    "tag": "C# · Logic",
    "os": "C#",
    "full": "Incorrect Comparison Operator",
    "intro": "Using > instead of >= excludes the boundary value, even when the rule says at least 18.",
    "calloutTitle": "⚠ Logic Error",
    "calloutText": "The intended rule includes age 18, so the comparison must include equality.",
    "incorrect": "int age = 18;\nif (age > 18) {\n    Console.WriteLine(\"Eligible\");\n} else {\n    Console.WriteLine(\"Not eligible\");\n}",
    "correct": "int age = 18;\nif (age >= 18) {\n    Console.WriteLine(\"Eligible\");\n} else {\n    Console.WriteLine(\"Not eligible\");\n}",
    "output": "Incorrect: Not eligible | Correct: Eligible",
    "steps": [
      {"title": "Read the rule.", "desc": "Age 18 or older should be eligible."},
      {"title": "Replace > with >=.", "desc": "Include the boundary value."},
      {"title": "Test the boundary.", "desc": "Try ages 17, 18, and 19."}
    ]
  },
  {
    "id": "csharp-formula",
    "title": "Incorrect Mathematical Formula",
    "min": 3,
    "icon": "×",
    "tone": "yellow",
    "cats": ["csharp", "logic"],
    "short": "Using the wrong arithmetic operator can produce an incorrect answer.",
    "tag": "C# · Logic",
    "os": "C#",
    "full": "Incorrect Mathematical Formula",
    "intro": "A program can run successfully but show an incorrect answer if the wrong arithmetic operator is used.",
    "calloutTitle": "⚠ Logic Error",
    "calloutText": "The area of a rectangle is length multiplied by width, not added together.",
    "incorrect": "int length = 5;\nint width = 3;\nint area = length + width;\nConsole.WriteLine(area);",
    "correct": "int length = 5;\nint width = 3;\nint area = length * width;\nConsole.WriteLine(area);",
    "output": "Incorrect: 8 | Correct: 15",
    "steps": [
      {"title": "Confirm the formula.", "desc": "Area = length × width."},
      {"title": "Change + to *.", "desc": "Use multiplication for the area."},
      {"title": "Run and check.", "desc": "Confirm the result is 15."}
    ]
  },
  {
    "id": "csharp-loop",
    "title": "Incorrect Loop Condition (Off-by-One Error)",
    "min": 3,
    "icon": "↻",
    "tone": "yellow",
    "cats": ["csharp", "logic"],
    "short": "Using i < 5 stops a loop before 5 when the intended output is 1 through 5.",
    "tag": "C# · Logic",
    "os": "C#",
    "full": "Incorrect Loop Condition (Off-by-One Error)",
    "intro": "Using i < 5 stops a loop before 5, even if the intended output is 1 through 5.",
    "calloutTitle": "⚠ Logic Error",
    "calloutText": "The corrected condition includes the ending value of 5.",
    "incorrect": "for (int i = 1; i < 5; i++) {\n  Console.Write(i + \" \" );\n}",
    "correct": "for (int i = 1; i <= 5; i++) {\n  Console.Write(i + \" \" );\n}",
    "output": "Incorrect: 1 2 3 4 | Correct: 1 2 3 4 5",
    "steps": [
      {"title": "List the expected values.", "desc": "The intended output is 1 through 5."},
      {"title": "Change the loop condition.", "desc": "Change i < 5 to i <= 5."},
      {"title": "Run again.", "desc": "Check that 5 appears."}
    ]
  },
  {
    "id": "csharp-logical-operator",
    "title": "Incorrect Logical Operator (AND Instead of OR)",
    "min": 4,
    "icon": "||",
    "tone": "yellow",
    "cats": ["csharp", "logic"],
    "short": "Using && when the rule requires either condition makes the condition too strict.",
    "tag": "C# · Logic",
    "os": "C#",
    "full": "Incorrect Logical Operator (AND Instead of OR)",
    "intro": "Students may join if they are at least 18 years old OR have parental consent. Using && incorrectly requires both conditions.",
    "calloutTitle": "⚠ Logic Error",
    "calloutText": "The OR operator (||) is true when either condition is true.",
    "incorrect": "int age = 17;\nbool hasParentConsent = true;\nif (age >= 18 && hasParentConsent) {\n  Console.WriteLine(\"Can join\");\n} else {\n  Console.WriteLine(\"Cannot join\");\n}",
    "correct": "int age = 17;\nbool hasParentConsent = true;\nif (age >= 18 || hasParentConsent) {\n  Console.WriteLine(\"Can join\");\n} else {\n  Console.WriteLine(\"Cannot join\");\n}",
    "output": "Incorrect: Cannot join | Correct: Can join",
    "steps": [
      {"title": "Confirm the rule.", "desc": "The rule requires either age 18+ or consent."},
      {"title": "Use || for OR.", "desc": "Replace && with ||."},
      {"title": "Test different values.", "desc": "Try different ages and consent values."}
    ]
  },
  {
    "id": "csharp-array-index",
    "title": "Array Index Out of Range",
    "min": 4,
    "icon": "[ ]",
    "tone": "yellow",
    "cats": ["csharp", "runtime"],
    "short": "Accessing an array index that does not exist causes an exception.",
    "tag": "C# · Runtime",
    "os": "C#",
    "full": "Array Index Out of Range",
    "intro": "Array positions start at index 0. A three-item array has indices 0, 1, and 2; index 3 does not exist.",
    "calloutTitle": "⚠ Runtime Error",
    "calloutText": "The incorrect code throws IndexOutOfRangeException. Use a valid index or Length - 1 for the last item.",
    "incorrect": "int[] scores = { 80, 90, 100 };\nConsole.WriteLine(scores[3]);",
    "correct": "int[] scores = { 80, 90, 100 };\nConsole.WriteLine(scores[scores.Length - 1]);",
    "output": "100",
    "steps": [
      {"title": "Check the array length.", "desc": "A three-item array uses indices 0, 1, and 2."},
      {"title": "Use a valid index.", "desc": "Use scores.Length - 1 for the last item."},
      {"title": "Run and confirm.", "desc": "The output should be 100."}
    ]
  },
  {
    "id": "csharp-file-not-found",
    "title": "Reading a File That Does Not Exist",
    "min": 4,
    "icon": "📄",
    "tone": "yellow",
    "cats": ["csharp", "runtime"],
    "short": "Reading a missing file can cause FileNotFoundException.",
    "tag": "C# · Runtime",
    "os": "C#",
    "full": "Reading a File That Does Not Exist",
    "intro": "File.ReadAllText reads a file at the specified path. If the file does not exist, a FileNotFoundException can occur.",
    "calloutTitle": "⚠ Runtime Error",
    "calloutText": "Check whether the file exists before trying to read it.",
    "incorrect": "string path = \"notes.txt\";\nstring text = File.ReadAllText(path);\nConsole.WriteLine(text);",
    "correct": "string path = \"notes.txt\";\nif (File.Exists(path)) {\n    Console.WriteLine(File.ReadAllText(path));\n} else {\n    Console.WriteLine(\"File not found.\");\n}",
    "steps": [
      {"title": "Check the file path.", "desc": "Make sure the file name and location are correct."},
      {"title": "Use File.Exists.", "desc": "Check the file before reading it."},
      {"title": "Run and verify.", "desc": "A clear message should appear if the file is absent."}
    ]
  }
];

var currentFilter = 'all';
var toastTimer;

var savedList = [];

try {
  var stored = localStorage.getItem('errorGuideSaved');
  if (stored) {
    savedList = JSON.parse(stored);
  }
} catch (error) {
  savedList = [];
}

if (!Array.isArray(savedList)) {
  savedList = [];
}

function isSaved(id) {
  return savedList.indexOf(id) !== -1;
}

function toggleSaved(id) {
  var position = savedList.indexOf(id);

  if (position === -1) {
    savedList.push(id);
  } else {
    savedList.splice(position, 1);
  }

  try {
    localStorage.setItem('errorGuideSaved', JSON.stringify(savedList));
  } catch (error) {
  }

  return position === -1;
}

function makeCard(guide) {
  var html = '';
  html += '<a class="err-card" href="#guide/' + guide.id + '">';
  html += '<span class="err-icon ' + guide.tone + '">' + guide.icon + '</span>';
  html += '<span class="err-text">';
  html += '<span class="err-title">' + guide.title + '</span>';
  html += '<span class="err-desc">' + guide.short + '</span>';
  html += '<span class="err-meta">' + guide.tag + ' · ' + guide.min + ' min</span>';
  html += '</span>';
  html += '<span class="chev">›</span>';
  html += '</a>';
  return html;
}

function makeStep(step, number) {
  var body = '';

  if (step.desc) {
    body = '<p>' + step.desc + '</p>';
  } else {
    body = '<ul>';
    for (var i = 0; i < step.bullets.length; i++) {
      body += '<li>' + step.bullets[i] + '</li>';
    }
    body += '</ul>';
  }

  var html = '';
  html += '<div class="step">';
  html += '<span class="num">' + number + '</span>';
  html += '<div class="step-body"><h4>' + step.title + '</h4>' + body + '</div>';
  html += '</div>';
  return html;
}

function findGuide(id) {
  for (var i = 0; i < guides.length; i++) {
    if (guides[i].id === id) {
      return guides[i];
    }
  }
  return null;
}

function showToast(message) {
  var toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.display = 'block';

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.style.display = 'none';
  }, 2000);
}

function showPage(name) {
  document.body.setAttribute('data-page', name);

  var pages = document.querySelectorAll('.page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = 'none';
  }

  var selectedPage = document.getElementById('page-' + name);

  if (selectedPage) {
    selectedPage.style.display = 'block';
  }

  window.scrollTo(0, 0);
}

function showHome() {
  currentFilter = 'all';

  var html = '';
  for (var i = 0; i < 3; i++) {
    html += makeCard(guides[i]);
  }

  document.getElementById('homeErrors').innerHTML = html;
  document.title = 'ErrorGuide';
  showPage('home');
}

function showGuides() {
  var html = '';
  var count = 0;

  for (var i = 0; i < guides.length; i++) {
    var guide = guides[i];

    if (currentFilter === 'all' || guide.cats.indexOf(currentFilter) !== -1) {
      html += makeCard(guide);
      count++;
    }
  }

  var chips = document.querySelectorAll('.chip');

  for (var j = 0; j < chips.length; j++) {
    if (chips[j].getAttribute('data-cat') === currentFilter) {
      chips[j].classList.add('active');
    } else {
      chips[j].classList.remove('active');
    }
  }

  document.getElementById('guideList').innerHTML = html;

  if (count === 1) {
    document.getElementById('guideCount').textContent = '1 beginner-friendly guide';
  } else {
    document.getElementById('guideCount').textContent = count + ' beginner-friendly guides';
  }

  document.title = 'ErrorGuide – Guides';
  showPage('guides');
}

function showSaved() {
  currentFilter = 'all';

  var html = '';
  var count = 0;

  for (var i = 0; i < guides.length; i++) {
    if (isSaved(guides[i].id)) {
      html += makeCard(guides[i]);
      count++;
    }
  }

  document.getElementById('savedList').innerHTML = html;

  if (count === 0) {
    document.getElementById('savedCount').style.display = 'none';
    document.getElementById('savedEmpty').style.display = 'block';
  } else {
    document.getElementById('savedCount').style.display = 'block';
    document.getElementById('savedEmpty').style.display = 'none';

    if (count === 1) {
      document.getElementById('savedCount').textContent = '1 saved guide';
    } else {
      document.getElementById('savedCount').textContent = count + ' saved guides';
    }
  }

  document.title = 'ErrorGuide – Saved';
  showPage('saved');
}

function showDetail(id) {
  var guide = findGuide(id);

  if (guide === null) {
    window.location.hash = '#guides';
    return;
  }

  currentFilter = 'all';

  var leftSteps = '';
  var rightSteps = '';

  for (var i = 0; i < guide.steps.length; i++) {
    if (i < 2) {
      leftSteps += makeStep(guide.steps[i], i + 1);
    } else {
      rightSteps += makeStep(guide.steps[i], i + 1);
    }
  }

  var trail = '';
  var html = '';
  var saveLabel = '☆ Save';
  var saveClass = 'save-btn';

  if (isSaved(guide.id)) {
    saveLabel = '★ Saved';
    saveClass = 'save-btn saved';
  }

  html += '<div class="detail-top">';
  html += '<a class="back" href="#guides">← All guides</a>';
  html += '<button class="' + saveClass + '" id="saveBtn" type="button">' + saveLabel + '</button>';
  html += '</div>';
  html += '<div class="detail-grid">';

  html += '<div class="col-left">';
  html += '<div class="tags"><span class="tag-a">' + guide.tag + '</span><span class="tag-b">' + guide.os + '</span></div>';
  html += '<h1 class="guide-title">' + guide.full + '</h1>';
  html += '<p class="guide-desc">' + guide.intro + '</p>';
  html += '<div class="guide-meta">◷ About ' + guide.min + ' min Beginner · ' + guide.steps.length + ' steps</div>';
  html += '<div class="callout"><h3>' + guide.calloutTitle + '</h3><p>' + guide.calloutText + '</p></div>';

  if (guide.incorrect) {
    html += '<div class="code-compare">';
    html += '<div class="code-box"><div class="code-label incorrect-label">Incorrect Code</div><pre><code>' + guide.incorrect.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre></div>';
    html += '<div class="code-box"><div class="code-label correct-label">Correct Code</div><pre><code>' + guide.correct.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre></div>';

    if (guide.output) {
      html += '<div class="code-output"><strong>Output:</strong> ' + guide.output + '</div>';
    }

    html += '</div>';
  }

  html += '<div class="panel">';
  html += '<h2>Let’s fix it</h2>';
  html += '<p class="sub">Try these in order.</p>';
  html += leftSteps;
  html += '</div>';
  html += '</div>';

  html += '<div class="col-right">';

  if (rightSteps !== '') {
    html += '<div class="panel plain">' + rightSteps + '</div>';
  }

  html += trail;
  html += '</div>';
  html += '</div>';

  html += renderGuideQuiz(guide);

  document.getElementById('detailContent').innerHTML = html;

  document.getElementById('saveBtn').addEventListener('click', function () {
    var nowSaved = toggleSaved(guide.id);

    if (nowSaved) {
      this.textContent = '★ Saved';
      this.className = 'save-btn saved';
      showToast('Saved! You can find it in the Saved page.');
    } else {
      this.textContent = '☆ Save';
      this.className = 'save-btn';
      showToast('Removed from Saved.');
    }
  });

  document.title = 'ErrorGuide – ' + guide.title;
  showPage('detail');
}

/* MAIN PAGE ROUTING */
function route() {
  var hash = window.location.hash.replace('#', '');

  if (hash === '') {
    hash = 'home';
  }

  if (hash.indexOf('guide/') === 0) {
    showDetail(hash.split('/')[1]);

  } else if (hash === 'guides') {
    showGuides();

  } else if (hash === 'saved') {
    showSaved();

  } else if (hash === 'assistant') {
    document.title = 'ErrorGuide – AI Assistant';
    showPage('assistant');

  } else if (hash === 'premium') {
    document.title = 'ErrorGuide – ErrorGuide+';
    showPage('premium');
    renderPremiumPage();

  } else {
    showHome();
  }
}

window.addEventListener('hashchange', route);

var guidesLinks = document.querySelectorAll('a[href="#guides"]');

for (var a = 0; a < guidesLinks.length; a++) {
  guidesLinks[a].addEventListener('click', function () {
    currentFilter = 'all';

    if (window.location.hash === '#guides') {
      showGuides();
    }
  });
}

var chips = document.querySelectorAll('.chip');

for (var c = 0; c < chips.length; c++) {
  chips[c].addEventListener('click', function () {
    currentFilter = this.getAttribute('data-cat');
    showGuides();
  });
}

var topics = document.querySelectorAll('.topic');

for (var t = 0; t < topics.length; t++) {
  topics[t].addEventListener('click', function () {
    var topic = this.getAttribute('data-topic');

    currentFilter = topic;
    window.location.hash = '#guides';
    showGuides();
  });
}

route();


function renderAssistantMarkdown(markdown, container) {
  container.textContent = "";

  const lines = markdown.split("\n");
  let index = 0;
  let currentList = null;

  function addInlineFormatting(element, text) {
    const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      element.appendChild(
        document.createTextNode(text.slice(lastIndex, match.index))
      );

      const token = match[0];
      let formatted;

      if (token.startsWith("**")) {
        formatted = document.createElement("strong");
        formatted.textContent = token.slice(2, -2);
      } else if (token.startsWith("`")) {
        formatted = document.createElement("code");
        formatted.textContent = token.slice(1, -1);
      } else {
        formatted = document.createElement("em");
        formatted.textContent = token.slice(1, -1);
      }

      element.appendChild(formatted);
      lastIndex = pattern.lastIndex;
    }

    element.appendChild(
      document.createTextNode(text.slice(lastIndex))
    );
  }

  function closeList() {
    currentList = null;
  }

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      closeList();
      index++;
      continue;
    }

    // Code blocks
    if (line.startsWith("```")) {
      closeList();

      const pre = document.createElement("pre");
      const code = document.createElement("code");

      index++;

      while (
        index < lines.length &&
        !lines[index].trim().startsWith("```")
      ) {
        code.textContent += lines[index] + "\n";
        index++;
      }

      pre.appendChild(code);
      container.appendChild(pre);
      index++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);

    if (headingMatch) {
      closeList();

      const heading = document.createElement(
        "h" + headingMatch[1].length
      );

      addInlineFormatting(heading, headingMatch[2]);
      container.appendChild(heading);

      index++;
      continue;
    }

    // Horizontal lines
    if (/^(-{3,}|\*{3,})$/.test(line)) {
      closeList();
      container.appendChild(document.createElement("hr"));

      index++;
      continue;
    }

    // Bullet and numbered lists
    const listMatch = line.match(/^([-*]|\d+\.)\s+(.+)$/);

    if (listMatch) {
      const isNumbered = /^\d+\./.test(listMatch[1]);
      const listType = isNumbered ? "ol" : "ul";

      if (!currentList || currentList.tagName.toLowerCase() !== listType) {
        closeList();
        currentList = document.createElement(listType);
        container.appendChild(currentList);
      }

      const item = document.createElement("li");
      addInlineFormatting(item, listMatch[2]);
      currentList.appendChild(item);

      index++;
      continue;
    }

    // Regular paragraphs
    closeList();

    const paragraph = document.createElement("p");
    addInlineFormatting(paragraph, line);
    container.appendChild(paragraph);

    index++;
  }
}


// ERRORGUIDE AI ASSISTANT
document.getElementById("analyzeBtn").addEventListener("click", async function () {
  const language = document.getElementById("languageSelect").value;
  const problem = document.getElementById("problemInput").value;
  const code = document.getElementById("codeInput").value;

  const resultBox = document.getElementById("assistantResult");
  const answerBox = document.getElementById("assistantAnswer");
  const analyzeBtn = document.getElementById("analyzeBtn");

  if (!code.trim()) {
    alert("Please paste your code first.");
    return;
  }

  resultBox.hidden = false;
  answerBox.textContent = "Analyzing your code... Please wait.";
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";

  try {
    const response = await fetch("https://errorguide-backend.onrender.com/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        language: language,
        problem: problem,
        code: code
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    renderAssistantMarkdown(data.answer, answerBox);

  } catch (error) {
    answerBox.textContent =
      "Unable to connect to ErrorGuide AI. Please make sure the backend is running.\n\n" +
      error.message;

  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze My Code →";
  }
});
