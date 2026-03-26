import React, { useState } from 'react';
import lessonsData from '../../data/lessons';

const Lessons = ({ onLessonComplete }) => {
  const [selectedLanguage, setSelectedLanguage] = React.useState('Python');
  const [selectedLevel, setSelectedLevel] = React.useState('All');
  const [explainLikeImTen, setExplainLikeImTen] = useState(null); // Stores {lessonId: boolean}

  const languages = Object.keys(lessonsData);
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Filter lessons based on selection
  const filteredLessons = lessonsData[selectedLanguage] || [];
  const levelFilteredLessons = selectedLevel === 'All' 
    ? filteredLessons 
    : filteredLessons.filter(lesson => lesson.level === selectedLevel);

  const handleCompleteLesson = (lessonId, xp) => {
    if (onLessonComplete) {
      onLessonComplete(lessonId, xp);
    }
  };

  const toggleExplainLikeImTen = (lessonId) => {
    setExplainLikeImTen(prev => ({
      ...prev,
      [lessonId]: !prev[lessonId]
    }));
  };

  // Simple explanations for common code patterns (would be expanded in a real app)
  const getExplainLikeImTenText = (lesson, language) => {
    switch (lesson.id) {
      case 1: // Hello World
        if (language === 'Python') {
          return "This code says 'Hello, World!' to the screen. It's like teaching your computer to say hello for the first time!";
        } else if (language === 'C++') {
          return "This code shows 'Hello, World!' on your screen. Think of it as your computer's first words!";
        } else if (language === 'Java') {
          return "This Java program displays 'Hello, World!' - it's like your computer learning to greet people!";
        } else if (language === 'HTML') {
          return "This creates a simple web page that shows 'Hello, World!' in a big heading. It's like making a digital poster!";
        }
        break;
        
      case 2: // Variables
        if (language === 'Python') {
          return "Think of variables like labeled boxes where you can store things. Here we put 'Alice' in a name box and 25 in an age box!";
        } else if (language === 'C++') {
          return "Variables are like labeled containers. We made a container called 'name' holding 'Alice' and another called 'age' holding 25.";
        } else if (language === 'Java') {
          return "In Java, variables are like labeled jars. We put the text 'Alice' in a jar called 'name' and the number 25 in a jar called 'age'.";
        } else if (language === 'HTML') {
          return "HTML doesn't really have variables like programming languages, but we're showing how to put text and numbers on a web page.";
        }
        break;
        
      case 3: // Control Flow - Even or Odd
        if (language === 'Python') {
          return "This checks if a number is even or odd - like seeing if you can split a group of objects into pairs with none left over!";
        }
        break;
        
      case 4: // Control Flow - Count to 10
        if (language === 'Python') {
          return "This counts from 1 to 10, like counting your fingers and toes but going further!";
        }
        break;
        
      default:
        return "This code does something cool! Try running it to see what happens.";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
          <select 
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {levelFilteredLessons.map(lesson => (
          <div key={lesson.id} className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="px-4 py-5 sm:px-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{lesson.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{lesson.description}</p>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                    ${lesson.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                      lesson.level === 'Intermediate' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'}`}>
                    {lesson.level}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {lesson.difficulty}/5
                  </span>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-200">
              <div className="px-4 py-4 sm:px-6">
                <p className="text-sm text-gray-600">{lesson.logicExplanation}</p>
              </div>
            </div>
            
            <div className="border-t border-gray-200">
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-gray-600">Visual explanation available</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-200">
              <div className="px-4 py-4 sm:px-6 space-y-3">
                <p className="text-sm font-medium text-gray-700">Code Example:</p>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleExplainLikeImTen(lesson.id)}
                    className={`text-sm font-medium text-blue-600 hover:text-blue-800 
                      ${explainLikeImTen[lesson.id] ? 'text-blue-800 font-semibold' : ''}`}
                  >
                    Explain Like I'm 10
                  </button>
                </div>
                <pre className="bg-gray-50 p-3 rounded overflow-x-auto mt-2">
                  <code className="text-sm text-gray-800">{lesson.codeExample}</code>
                </pre>
                {explainLikeImTen[lesson.id] && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <p className="text-sm font-medium text-blue-800 flex items-center space-x-2">
                      <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Simple Explanation
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lessons;
