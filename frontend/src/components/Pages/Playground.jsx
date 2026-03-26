import React, { useState, useRef } from 'react';
import { MonacoEditor } from '@monaco-editor/react';
import { executeCode } from '../../services/codeExecutionService';

const PlaygroundPage = () => {
  const [language, setLanguage] = useState('python');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState(null);
  const [translatedError, setTranslatedError] = useState('');
  const editorRef = useRef(null);
  const [code, setCode] = useState('');

  // Set initial code based on language
  React.useEffect(() => {
    const initialCode = language === 'python' ? '# Write your Python code here\nprint("Hello, World!")' :
                       language === 'cpp' ? '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}' :
                       language === 'java' ? 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}' :
                       '<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <h1>Hello, World!</h1>\n</body>\n</html>';
    setCode(initialCode);
  }, [language]);

  // Handle language change
  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  // Translate technical error messages to beginner-friendly explanations
  const translateError = (errorMessage) => {
    const lowerError = errorMessage.toLowerCase();
    
    if (lowerError.includes('syntaxerror')) {
      return "There's a typo or missing character in your code. Check for missing parentheses, quotes, or semicolons.";
    }
    
    if (lowerError.includes('nameerror') || lowerError.includes('is not defined')) {
      return "You're using a variable or function that hasn't been defined yet. Make sure you've declared it before using it.";
    }
    
    if (lowerError.includes('typeerror')) {
      return "You're trying to use a value in a way that doesn't match its type. For example, treating a number like text or vice versa.";
    }
    
    if (lowerError.includes('indentationerror') || lowerError.includes('unexpected indent')) {
      return "Your code spacing is inconsistent. In Python, indentation is important - make sure your code lines up properly.";
    }
    
    if (lowerError.includes('referenceerror')) {
      return "You're trying to use a variable that doesn't exist. Check if you spelled the variable name correctly.";
    }
    
    if (lowerError.includes('indexoutofbounds') || lowerError.includes('index out of range')) {
      return "You're trying to access an item in a list or array that doesn't exist. Check if your index is within the valid range.";
    }
    
    if (lowerError.includes('divide by zero')) {
      return "You're trying to divide a number by zero, which isn't possible in mathematics.";
    }
    
    // Default translation
    return "Something went wrong with your code. Check for typos and make sure all your brackets, quotes, and parentheses match up.";
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('');
    setError(null);
    setTranslatedError('');
    
    try {
      const result = await executeCode(code, language);
      
      if (result.success) {
        setOutput(result.output);
      } else {
        setError(result.errors || 'An unknown error occurred.');
        setTranslatedError(translateError(result.errors));
      }
    } catch (err) {
      setError('An error occurred while executing the code.');
      setTranslatedError(translateError(err.message));
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Code Playground
          </h2>
          <p className="text-lg text-gray-600">
            Write, run, and test your code in real-time with instant feedback.
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-lg font-medium text-gray-900">Editor</span>
            </div>
            <div className="flex items-center space-x-3">
              <label className="text-sm font-medium text-gray-700">Language:</label>
              <select
                value={language}
                onChange={handleLanguageChange}
                className="ml-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm sm:max-w-xs"
              >
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
                <option value="html">HTML</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col h-96">
            <div className="flex-1">
              <div className="h-full w-full border-t border-gray-100">
                <MonacoEditor
                  height="100%"
                  width="100%"
                  language={language}
                  value={code}
                  onChange={setCode}
                  theme="vs-dark"
                  options={{
                    selectOnLineNumbers: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    readOnly: false,
                    cursorBlinking: 'solid',
                    fontSize: 14,
                    lineNumbers: 'on',
                    wordWrap: 'off',
                    automaticLayout: true,
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center px-4 py-3 border-t border-gray-100">
            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>
        </div>
        
        {output || error ? (
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-lg font-medium text-gray-900">Output</span>
              </div>
            </div>
            <div className="px-4 py-4">
              {error ? (
                <>
                  <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-3">
                    <p className="font-medium">Error:</p>
                    <p className="text-sm">{translatedError}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <pre className="text-xs text-gray-800 whitespace-pre-wrap">{error}</pre>
                  </div>
                </>
              ) : (
                <div className="bg-gray-50 p-4 rounded">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">{output}</pre>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PlaygroundPage;