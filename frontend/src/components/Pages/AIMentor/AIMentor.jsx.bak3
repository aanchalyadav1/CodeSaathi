import React, { useState } from 'react';

const AIMentorPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm SaathiBot, your AI coding mentor. How can I help you today?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: input,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Simulate AI response delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock AI responses based on keywords
      const botResponse = generateMockResponse(input);
      
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error. Please try again.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return "Hello! I'm SaathiBot, your AI coding mentor. I can help explain code concepts, debug errors, and generate practice problems. What would you like to learn about?";
    }
    
    if (lowerInput.includes('python') && lowerInput.includes('loop')) {
      return "In Python, loops allow you to repeat a block of code multiple times. There are two main types:\n\n1. **For loops**: Used when you know how many times you want to iterate.\n   ```python\n   for i in range(5):  // i will take values 0, 1, 2, 3, 4\n       print(i)\n   ```\n\n2. **While loops**: Used when you want to repeat until a condition is met.\n   ```python\n   count = 0\n   while count < 5:\n       print(count)\n       count += 1\n   ```\n\nWould you like me to explain any specific type of loop in more detail?";
    }
    
    if (lowerInput.includes('error') || lowerInput.includes('debug')) {
      return "I'd be happy to help you debug your code! Please share the code snippet you're having trouble with, along with any error messages you're seeing. I'll analyze it and suggest fixes.\n\nFor example, you could share something like:\n```python\n# Your code here\n```\nAnd tell me what error you're getting.";
    }
    
    if (lowerInput.includes('practice') || lowerInput.includes('exercise')) {
      return "Sure! I can generate practice problems for you. What topic would you like to practice?\n\nSome options:\n- Variables and data types\n- Control flow (if-else, loops)\n- Functions\n- Data structures (lists, arrays)\n- Object-oriented programming\n\nJust let me know what you'd like to work on!";
    }
    
    if (lowerInput.includes('explain')) {
      return "I can explain coding concepts in simple terms! What would you like me to explain?\n\nFor example:\n- What is a variable?\n- How do loops work?\n- What's the difference between a list and a tuple?\n- How does recursion work?\n\nJust ask about any concept you're curious about!";
    }
    
    // Default response
    return "That's an interesting question! I'm SaathiBot, your AI coding mentor. I can help you with:\n\n🔹 Explaining coding concepts in simple terms\n🔹 Debugging code errors\n🔹 Generating practice problems\n🔹 Answering programming questions\n\nCould you please rephrase your question or tell me more specifically what you'd like help with?";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            SaathiBot - Your AI Coding Mentor
          </h2>
          <p className="text-lg text-gray-600">
            Get help with coding concepts, debugging, and practice problems from your AI mentor.
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[70vh] flex flex-col">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map(message => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-lg 
                  ${message.isUser ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}
                  ${message.isUser ? 'rounded-br-none' : 'rounded-bl-none'}
                `}>
                  <p className="text-sm">{message.text}</p>
                  <span className="text-xs block text-opacity-75 mt-1">
                    {message.timestamp}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] px-4 py-2 rounded-lg bg-gray-100 text-gray-800 rounded-bl-none">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse delay-100"></div>
                    <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse delay-200"></div>
                    <span className="text-xs">SaathiBot is thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input Area */}
          <div className="flex items-center px-4 py-3 border-t border-gray-100">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask SaathiBot about coding concepts, debugging, or practice problems..."
              className="flex-1 resize-none p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              rows={2}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className={`ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white 
                bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Quick Help Topics
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button 
              onClick={() => {
                setInput("Explain how loops work in Python");
                sendMessage();
              }}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-left hover:shadow-md transition-shadow"
            >
              <div className="flex items-center space-x-3">
                <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Explain how loops work in Python
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMentorPage;
