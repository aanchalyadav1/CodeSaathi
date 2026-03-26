export const lessons = {
  Python: [
    {
      id: 1,
      title: "Introduction to Python",
      description: "Learn the basics of Python programming language",
      level: "Beginner",
      logicExplanation: "Python is an interpreted, high-level programming language known for its simplicity and readability. It uses indentation to define code blocks instead of braces or keywords.",
      visualExplanation: "https://via.placeholder.com/400x200?text=Python+Logic+Visualization",
      codeExample: "# This is a comment in Python\nprint(\"Hello, World!\")\n\n# Variables\nname = \"Alice\"\nage = 25\nprint(f\"My name is {name} and I am {age} years old.\")",
      practiceExercises: [
        {
          id: 1,
          title: "Hello World",
          description: "Write a program that prints 'Hello, World!'",
          starterCode: "# Write your code here\n",
          solution: "print(\"Hello, World!\")"
        },
        {
          id: 2,
          title: "Variables",
          description: "Create variables for your name and age, then print them",
          starterCode: "# Write your code here\n",
          solution: "name = \"Alice\"\nage = 25\nprint(f\"Name: {name}, Age: {age}\")"
        }
      ],
      tags: ["basics", "syntax", "variables"],
      difficulty: 1
    },
    {
      id: 2,
      title: "Control Flow in Python",
      description: "Learn about if-else statements and loops",
      level: "Beginner",
      logicExplanation: "Control flow statements allow you to make decisions and repeat actions in your code. If-else statements execute different code based on conditions, while loops repeat code multiple times.",
      visualExplanation: "https://via.placeholder.com/400x200?text=Control+Flow+Visualization",
      codeExample: "# If-else statement\nage = 18\nif age >= 18:\n    print(\"You are an adult.\")\nelse:\n    print(\"You are a minor.\")\n\n# For loop\nfor i in range(5):\n    print(f\"Count: {i}\")\n\n# While loop\ncount = 0\nwhile count < 3:\n    print(f\"Count: {count}\")\n    count += 1",
      practiceExercises: [
        {
          id: 3,
          title: "Even or Odd",
          description: "Write a program that checks if a number is even or odd",
          starterCode: "# Write your code here\nnumber = 7\n",
          solution: "number = 7\nif number % 2 == 0:\n    print(f\"{number} is even\")\nelse:\n    print(f\"{number} is odd\")"
        },
        {
          id: 4,
          title: "Count to 10",
          description: "Use a loop to print numbers from 1 to 10",
          starterCode: "# Write your code here\n",
          solution: "for i in range(1, 11):\n    print(i)"
        }
      ],
      tags: ["control-flow", "conditionals", "loops"],
      difficulty: 2
    }
  ],
  "C++": [
    {
      id: 3,
      title: "Introduction to C++",
      description: "Learn the basics of C++ programming language",
      level: "Beginner",
      logicExplanation: "C++ is a powerful, high-performance programming language that extends C with object-oriented features. It requires explicit type declarations and uses semicolons to end statements.",
      visualExplanation: "https://via.placeholder.com/400x200?text=C+++Logic+Visualization",
      codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // This is a comment in C++\n    cout << \"Hello, World!\" << endl;\n    \n    // Variables\n    string name = \"Alice\";\n    int age = 25;\n    cout << \"My name is \" << name << \" and I am \" << age << \" years old.\" << endl;\n    \n    return 0;\n}",
      practiceExercises: [
        {
          id: 5,
          title: "Hello World",
          description: "Write a program that prints 'Hello, World!'",
          starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}",
          solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}"
        },
        {
          id: 6,
          title: "Variables",
          description: "Create variables for your name and age, then print them",
          starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}",
          solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    string name = \"Alice\";\n    int age = 25;\n    cout << \"Name: \" << name << \", Age: \" << age << endl;\n    return 0;\n}"
        }
      ],
      tags: ["basics", "syntax", "variables"],
      difficulty: 1
    }
  ],
  Java: [
    {
      id: 7,
      title: "Introduction to Java",
      description: "Learn the basics of Java programming language",
      level: "Beginner",
      logicExplanation: "Java is a versatile, object-oriented programming language known for its 'write once, run anywhere' capability. It requires all code to be inside classes and uses strong typing.",
      visualExplanation: "https://via.placeholder.com/400x200?text=Java+Logic+Visualization",
      codeExample: "public class HelloWorld {\n    public static void main(String[] args) {\n        // This is a comment in Java\n        System.out.println(\"Hello, World!\");\n        \n        // Variables\n        String name = \"Alice\";\n        int age = 25;\n        System.out.println(\"My name is \" + name + \" and I am \" + age + \" years old.\");\n    }\n}",
      practiceExercises: [
        {
          id: 7,
          title: "Hello World",
          description: "Write a program that prints 'Hello, World!'",
          starterCode: "public class HelloWorld {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
          solution: "public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}"
        },
        {
          id: 8,
          title: "Variables",
          description: "Create variables for your name and age, then print them",
          starterCode: "public class HelloWorld {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
          solution: "public class HelloWorld {\n    public static void main(String[] args) {\n        String name = \"Alice\";\n        int age = 25;\n        System.out.println(\"Name: \" + name + \", Age: \" + age);\n    }\n}"
        }
      ],
      tags: ["basics", "syntax", "variables"],
      difficulty: 1
    }
  ],
  "Web Development": [
    {
      id: 9,
      title: "Introduction to HTML",
      description: "Learn the basics of HTML for web development",
      level: "Beginner",
      logicExplanation: "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It uses tags to structure content and define elements on a page.",
      visualExplanation: "https://via.placeholder.com/400x200?text=HTML+Logic+Visualization",
      codeExample: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My First Web Page</title>\n</head>\n<body>\n    <!-- This is a comment in HTML -->\n    <h1>Hello, World!</h1>\n    <p>My name is Alice and I am 25 years old.</p>\n    \n    <ul>\n        <li>Item 1</li>\n        <li>Item 2</li>\n        <li>Item 3</li>\n    </ul>\n</body>\n</html>",
      practiceExercises: [
        {
          id: 9,
          title: "Basic HTML Page",
          description: "Create a simple HTML page with a heading and paragraph",
          starterCode: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My First Web Page</title>\n</head>\n<body>\n    <!-- Write your code here -->\n</body>\n</html>",
          solution: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My First Web Page</title>\n</head>\n<body>\n    <h1>Hello, World!</h1>\n    <p>My name is Alice and I am 25 years old.</p>\n</body>\n</html>"
        },
        {
          id: 10,
          title: "HTML List",
          description: "Create an unordered list with three items",
          starterCode: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My List</title>\n</head>\n<body>\n    <!-- Write your code here -->\n</body>\n</html>",
          solution: "<!DOCTYPE htm
