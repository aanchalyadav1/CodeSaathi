import React from 'react';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Calculator App",
      description: "Build a basic calculator with addition, subtraction, multiplication, and division",
      languages: ["Python", "JavaScript"],
      difficulty: "Beginner",
      image: "https://via.placeholder.com/300x200?text=Calculator+App",
      features: ["Basic arithmetic operations", "Clear display", "Error handling"]
    },
    {
      id: 2,
      title: "Quiz Application",
      description: "Create an interactive quiz with multiple choice questions and scoring",
      languages: ["JavaScript", "HTML/CSS"],
      difficulty: "Intermediate",
      image: "https://via.placeholder.com/300x200?text=Quiz+App",
      features: ["Multiple choice questions", "Score tracking", "Timer functionality"]
    },
    {
      id: 3,
      title: "Todo List Manager",
      description: "Build a todo app with add, remove, and mark as complete functionality",
      languages: ["Python", "JavaScript"],
      difficulty: "Intermediate",
      image: "https://via.placeholder.com/300x200?text=Todo+App",
      features: ["Add/remove tasks", "Mark as complete", "Local storage persistence"]
    },
    {
      id: 4,
      title: "Simple Chatbot",
      description: "Create a rule-based chatbot that responds to user inputs",
      languages: ["Python", "JavaScript"],
      difficulty: "Advanced",
      image: "https://via.placeholder.com/300x200?text=Chatbot",
      features: ["Pattern matching", "Response generation", "Conversation flow"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Projects
        </h2>
        <p className="mb-8 text-lg text-gray-600">
          Apply your coding skills by building real-world projects from start to finish.
        </p>
        
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
          {projects.map(project => (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border border-blue-100/50">
              <div className="h-48">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover rounded-t-xl"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">{project.title}</h3>
                <p className="mb-4 text-gray-600">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                    ${project.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                      project.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'}`}>
                    {project.difficulty}
                  </span>
                  {project.languages.map(lang => (
                    <span key={lang} className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {lang}
                    </span>
                  ))}
                </div>
                
                <h4 className="text-sm font-medium text-gray-700 mb-2">Features:</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {project.features.map(feature => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                
                <div className="mt-6 text-right">
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    Start Project
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
