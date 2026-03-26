import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGamification } from '../../context/GamificationContext';

const DashboardPage = () => {
  const { userData } = useGamification();
  const navigate = useNavigate();
  const [recommendedLessons, setRecommendedLessons] = useState([]);
  const [weakTopics, setWeakTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate personalized recommendations based on user progress
    generateRecommendations();
  }, [userData]);

  const generateRecommendations = () => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Sample lesson database
      const allLessons = {
        Python: [
          { id: 101, title: 'Functions in Python', language: 'Python', level: 'Beginner', xp: 150, topic: 'functions' },
          { id: 102, title: 'Loops in Python', language: 'Python', level: 'Beginner', xp: 150, topic: 'loops' },
          { id: 103, title: 'Data Structures in Python', language: 'Python', level: 'Intermediate', xp: 200, topic: 'data structures' },
          { id: 104, title: 'Object-Oriented Python', language: 'Python', level: 'Intermediate', xp: 250, topic: 'OOP' },
          { id: 105, title: 'File Handling in Python', language: 'Python', level: 'Intermediate', xp: 200, topic: 'file handling' }
        ],
        "C++": [
          { id: 201, title: 'Functions in C++', language: 'C++', level: 'Beginner', xp: 150, topic: 'functions' },
          { id: 202, title: 'Pointers in C++', language: 'C++', level: 'Intermediate', xp: 200, topic: 'pointers' },
          { id: 203, title: 'Classes in C++', language: 'C++', level: 'Intermediate', xp: 250, topic: 'classes' },
          { id: 204, title: 'Inheritance in C++', language: 'C++', level: 'Intermediate', xp: 250, topic: 'inheritance' }
        ],
        Java: [
          { id: 301, title: 'Methods in Java', language: 'Java', level: 'Beginner', xp: 150, topic: 'methods' },
          { id: 302, title: 'Arrays in Java', language: 'Java', level: 'Beginner', xp: 150, topic: 'arrays' },
          { id: 303, title: 'Inheritance in Java', language: 'Java', level: 'Intermediate', xp: 250, topic: 'inheritance' },
          { id: 304, title: 'Interfaces in Java', language: 'Java', level: 'Intermediate', xp: 200, topic: 'interfaces' }
        ],
        "Web Development": [
          { id: 401, title: 'CSS Basics', language: 'Web Development', level: 'Beginner', xp: 150, topic: 'styling' },
          { id: 402, title: 'JavaScript Fundamentals', language: 'Web Development', level: 'Beginner', xp: 150, topic: 'javascript' },
          { id: 403, title: 'Responsive Design', language: 'Web Development', level: 'Intermediate', xp: 200, topic: 'responsive design' },
          { id: 404, title: 'DOM Manipulation', language: 'Web Development', level: 'Intermediate', xp: 200, topic: 'DOM' }
        ]
      };

      // Determine user's weak topics based on completed lessons
      const completedLessons = userData.completedLessons;
      const weakTopics = [];
      
      // Simple logic: if user hasn't completed many lessons in a topic, mark as weak
      const topicCounts = {
        functions: 0,
        loops: 0,
        'data structures': 0,
        OOP: 0,
        pointers: 0,
        classes: 0,
        methods: 0,
        arrays: 0,
        inheritance: 0,
        'interfaces': 0,
        styling: 0,
        javascript: 0,
        'responsive design': 0,
        'file handling': 0,
        DOM: 0
      };

      // Count completed lessons by topic (simplified mapping)
      completedLessons.forEach(id => {
        // Map lesson IDs to topics (this would come from a real database)
        if (id === 1 || id === 2) topicCounts.functions += 1;
        if (id === 3 || id === 4) topicCounts.loops += 1;
        if (id === 5 || id === 6) topicCounts['data structures'] += 1;
        if (id === 7 || id === 8) topicCounts.OOP += 1;
        if (id === 9 || id === 10) topicCounts.pointers += 1;
        if (id === 11 || id === 12) topicCounts.classes += 1;
        if (id === 13 || id === 14) topicCounts.methods += 1;
        if (id === 15 || id === 16) topicCounts.arrays += 1;
        if (id === 17 || id === 18) topicCounts.inheritance += 1;
        if (id === 19 || id === 20) topicCounts['interfaces'] += 1;
        if (id === 21 || id === 22) topicCounts.styling += 1;
        if (id === 23 || id === 24) topicCounts.javascript += 1;
        if (id === 25 || id === 26) topicCounts['responsive design'] += 1;
        if (id === 27 || id === 28) topicCounts['file handling'] += 1;
        if (id === 29 || id === 30) topicCounts.DOM += 1;
      });

      // Identify weak topics (less than 2 completed lessons)
      Object.keys(topicCounts).forEach(topic => {
        if (topicCounts[topic] < 2) {
          weakTopics.push(topic);
        }
      });

      setWeakTopics(weakTopics);

      // Generate personalized recommendations
      const recommendations = [];
      
      // Add lessons for weak topics (priority)
      weakTopics.forEach(topic => {
        Object.values(allLessons).forEach(langLessons => {
          langLessons.forEach(lesson => {
            if (lesson.topic === topic && !recommendations.some(r => r.id === lesson.id)) {
              recommendations.push(lesson);
            }
          });
        });
      });

      // Add some general recommendations based on level
      if (recommendations.length < 3) {
        const userLevel = userData.level;
        Object.values(allLessons).forEach(langLessons => {
          langLessons.forEach(lesson => {
            // Avoid duplicates
            if (recommendations.some(r => r.id === lesson.id)) return;
            
            // Add level-appropriate lessons
            if (
              (userLevel === 1 && lesson.level === 'Beginner') ||
              (userLevel === 2 && (lesson.level === 'Beginner' || lesson.level === 'Intermediate')) ||
              (userLevel >= 3 && lesson.level === 'Intermediate')
            ) {
              recommendations.push(lesson);
            }
          });
        });
      }

      // Limit to 6 recommendations and shuffle for variety
      setRecommendedLessons(recommendations
        .sort(() => Math.random() - 0.5)
        .slice(0, 6));
      
      setLoading(false);
    }, 1000);
  };

  const handleLessonClick = (lesson) => {
    navigate(`/learn?language=${lesson.language.toLowerCase()}&lesson=${lesson.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Dashboard</h2>
            <p className="text-lg text-gray-600">Loading your personalized recommendations...</p>
            <div className="mt-4 flex items-center justify-center">
              <div className="h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Dashboard
          </h2>
          <p className="text-lg text-gray-600">
            Track your progress, maintain your streak, and see what's next.
          </p>
        </div>
        
        {/* Stats Overview */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-blue-100/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Level</p>
                <p className="text-2xl font-bold text-gray-900">{userData.level}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-blue-100/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">XP</p>
                <p className="text-2xl font-bold text-gray-900">{userData.xp}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-blue-100/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Weak Topics */}
        {weakTopics.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Areas for Improvement</h3>
            <div className="flex flex-wrap gap-3">
              {weakTopics.map((topic, index) => (
                <span key={index} className="px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                  {topic.replace('_', ' ' ).replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              ))}
            </div>
          </div>
        )}
        {/* Recommended Lessons */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended for You</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedLessons.map(lesson => (
              <div key={lesson.id} className="bg-white rounded-xl shadow-sm border border-blue-100/50 hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleLessonClick(lesson)}>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{lesson.title}</h3>
                      <p className="text-sm text-gray-500">{lesson.language}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                        ${lesson.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                        lesson.level === 'Intermediate' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                      {lesson.level}
                    </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {lesson.difficulty}/5
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{lesson.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
