import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LearnPage from './components/Pages/Learn';
import PlaygroundPage from './components/Pages/Playground';
import LogicBuilderPage from './components/Pages/LogicBuilder';
import ProjectsPage from './components/Pages/Projects';
import DashboardPage from './components/Pages/Dashboard';
import AIMentorPage from './components/Pages/AIMentor/AIMentor';
import { useLanguage } from './context/LanguageContext';
import './App.css';

function App() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
        <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-blue-200/50">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <img className="h-8 w-auto" src="https://via.placeholder.com/40" alt="CodeSaathi" />
                </div>
                <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-4">
                    <Link to="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                    <Link to="/learn" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Learn</Link>
                    <Link to="/playground" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Playground</Link>
                    <Link to="/logic-builder" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Logic Builder</Link>
                    <Link to="/projects" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Projects</Link>
                    <Link to="/dashboard" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                    <Link to="/ai-mentor" className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">AI Mentor</Link>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="flex items-center space-x-3">
                  <Link to="/" className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    Start Learning
                  </Link>
                  <button
                    onClick={toggleLanguage}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 ml-2"
                  >
                    {language === 'english' ? 'हिंग्लिश में 전환 करें' : 'Switch to English'}
                  </button>
                </div>
              </div>
            </div>
          </nav>
        </header>

      <main className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route path="/learn" element={<LearnPage language={language} />} />
          <Route path="/playground" element={<PlaygroundPage language={language} />} />
          <Route path="/logic-builder" element={<LogicBuilderPage language={language} />} />
          <Route path="/projects" element={<ProjectsPage language={language} />} />
          <Route path="/dashboard" element={<DashboardPage language={language} />} />
          <Route path="/ai-mentor" element={<AIMentorPage language={language} />} />
        </Routes>
      </main>

      <footer className="border-t border-blue-200/50 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          Built with ❤️ by Team VisionCoders
        </div>
      </footer>
    </div>
    </Router>
  );
}

// Home page component
function HomePage({ language }) {
  const translate = (key) => {
    // Simple translation for demo - in reality, use the context hook
    // But we're passing language as prop for simplicity in this component
    const hinglishTranslations = {
      "Learn Coding with Logic, Not Confusion.": "तर्क के साथ कोड सीखें, भ्रम नहीं।",
      "Practice. Learn. Build. Repeat.": "अभ्यास करें। सीखें। बनाएं। दोहराएं।",
      "Start Learning": "सीखना शुरू करें"
    };
    
    if (language === 'hinglish') {
      return hinglishTranslations[key] || key;
    }
    return key;
  };

  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
        {translate("Learn Coding with Logic, Not Confusion.")}
      </h1>
      <p className="mt-4 text-lg text-gray-600 sm:text-xl max-w-2xl mx-auto">
        {translate("Practice. Learn. Build. Repeat.")}
      </p>
      <div className="mt-8">
        <Link to="/learn" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm">
          {translate("Start Learning")}
        </Link>
      </div>
    </section>
  );
}

export default App;
