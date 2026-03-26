// AI-based Problem Generator Service
// Generates coding problems based on student level and learning topics

// Mock problem database - in a real app, this would come from a database or AI service
const problemDatabase = {
  Python: {
    Beginner: [
      {
        id: 1,
        title: "Hello World",
        description: "Write a program that prints 'Hello, World!' to the screen.",
        difficulty: "Easy",
        topic: "basics",
        starterCode: "# Write your code here\n",
        expectedOutput: "Hello, World!",
        hints: [
          "Use the print() function to display text",
          "Remember to put your text in quotation marks",
          "Example: print(\"Hello, World!\")"
        ]
      },
      {
        id: 2,
        title: "Simple Calculator",
        description: "Create a program that adds two numbers and prints the result.",
        difficulty: "Easy",
        topic: "variables",
        starterCode: "# Write your code here\n",
        expectedOutput: "The sum is: 15", // Assuming 7 + 8
        hints: [
          "Store the numbers in variables",
          "Use the + operator to add them",
          "Print the result using print()"
        ]
      },
      {
        id: 3,
        title: "Even or Odd Checker",
        description: "Write a program that checks if a number is even or odd.",
        difficulty: "Medium",
        topic: "conditionals",
        starterCode: "# Write your code here\nnumber = 7\n",
        expectedOutput: "7 is odd",
        hints: [
          "Use the modulo operator (%) to check if a number is divisible by 2",
          "If number % 2 equals 0, it's even; otherwise, it's odd",
          "Use an if-else statement to print the result"
        ]
      }
    ],
    Intermediate: [
      {
        id: 4,
        title: "Factorial Calculator",
        description: "Write a program that calculates the factorial of a given number.",
        difficulty: "Medium",
        topic: "loops",
        starterCode: "# Write your code here\nnumber = 5\n",
        expectedOutput: "120", // 5! = 5*4*3*2*1 = 120
        hints: [
          "Use a loop to multiply numbers from 1 to the given number",
          "Start with a result variable set to 1",
          "Multiply the result by each number in the loop"
        ]
      },
      {
        id: 5,
        title: "Palindrome Checker",
        description: "Write a program that checks if a word reads the same forwards and backwards.",
        difficulty: "Medium",
        topic: "strings",
        starterCode: "# Write your code here\nword = \"racecar\"\n",
        expectedOutput: "racecar is a palindrome",
        hints: [
          "You can reverse a string using slicing: word[::-1]",
          "Compare the original word with its reversed version",
          "Use an if-else statement to print the result"
        ]
      }
    ],
    Advanced: [
      {
        id: 6,
        title: "Simple Text Editor",
        description: "Create a program that allows users to add, view, and delete notes.",
        difficulty: "Hard",
        topic: "data structures",
        starterCode: "# Write your code here\n",
        expectedOutput: "Notes: ['Buy groceries', 'Walk the dog']",
        hints: [
          "Use a list to store the notes",
          "Create functions for adding, viewing, and deleting notes",
          "Use a loop to keep the program running until the user chooses to exit"
        ]
      }
    ]
  },
  "C++": {
    Beginner: [
      {
        id: 101,
        title: "Hello World",
        description: "Write a program that prints 'Hello, World!' to the screen.",
        difficulty: "Easy",
        topic: "basics",
        starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}",
        expectedOutput: "Hello, World!",
        hints: [
          "Use cout to print text to the screen",
          "Remember to include the iostream library",
          "Don't forget to end your statement with a semicolon"
        ]
      }
    ]
    // ... more problems would be added in a real implementation
  },
  Java: {
    Beginner: [
      {
        id: 201,
        title: "Hello World",
        description: "Write a program that prints 'Hello, World!' to the screen.",
        difficulty: "Easy",
        topic: "basics",
        starterCode: "public class HelloWorld {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
        expectedOutput: "Hello, World!",
        hints: [
          "Use System.out.println() to print text to the screen",
          "Remember that all code must be inside a class",
          "Don't forget to end your statement with a semicolon"
        ]
      }
    ]
    // ... more problems would be added in a real implementation
  },
  "Web Development": {
    Beginner: [
      {
        id: 301,
        title: "Basic HTML Page",
        description: "Create a simple HTML page with a heading and a paragraph.",
        difficulty: "Easy",
        topic: "HTML basics",
        starterCode: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <!-- Write your code here -->\n</body>\n</html>",
        expectedOutput: "A web page with a heading and paragraph",
        hints: [
          "Use <h1> for a main heading",
          "Use <p> for a paragraph",
          "Don't forget to close your tags"
        ]
      }
    ]
    // ... more problems would be added in a real implementation
  }
};

/**
 * Generate a problem based on language, level, and topic
 * @param {string} language - Programming language (Python, C++, Java, Web Development)
 * @param {string} level - Difficulty level (Beginner, Intermediate, Advanced)
 * @param {string} topic - Specific topic to focus on (optional)
 * @returns {Object} Generated problem
 */
export const generateProblem = (language, level, topic = null) => {
  // Get problems for the specified language and level
  const languageProblems = problemDatabase[language] || {};
  const levelProblems = languageProblems[level] || [];
  
  // If a topic is specified, filter problems by topic
  let filteredProblems = levelProblems;
  if (topic) {
    filteredProblems = levelProblems.filter(problem => 
      problem.topic.toLowerCase().includes(topic.toLowerCase())
    );
  }
  
  // If we have filtered problems, use those; otherwise use all level problems
  const problemsToChooseFrom = filteredProblems.length > 0 ? filteredProblems : levelProblems;
  
  // If still no problems, fallback to any available problems for the language
  const finalProblems = problemsToChooseFrom.length > 0 ? 
    problemsToChooseFrom : 
    Object.values(languageProblems).flat();
  
  // Select a random problem
  const randomIndex = Math.floor(Math.random() * finalProblems.length);
  const selectedProblem = { ...finalProblems[randomIndex] };
  
  // Add a unique ID to prevent caching issues
  selectedProblem.id = Date.now() + randomIndex;
  
  return selectedProblem;
};

/**
 * Get a list of available topics for a language and level
 * @param {string} language - Programming language
 * @param {string} level - Difficulty level
 * @returns {Array} List of available topics
 */
export const getAvailableTopics = (language, level) => {
  const languageProblems = problemDatabase[language] || {};
  const levelProblems = languageProblems[level] || [];
  
  // Extract unique topics
  const topics = [...new Set(levelProblems.map(problem => problem.topic))];
  return topics;
};

/**
 * Get problems by difficulty level
 * @param {string} language - Programming language
 * @param {string} difficulty - Difficulty level (Easy, Medium, Hard)
 * @returns {Array} List of problems matching the difficulty
 */
export const getProblemsByDifficulty = (language, difficulty) => {
  const languageProblems = problemDatabase[language] || {};
  let allProblems = [];
  
  // Flatten all problems from all levels
  Object.values(languageProblems).forEach(levelProblems => {
    allProblems = [...allProblems, ...levelProblems];
  });
  
  // Filter by difficulty
  return allPro
