import React, { useContext } from 'react';
import Lessons from '../../components/Lessons/Lessons';
import { useGamification } from '../../context/GamificationContext';

const LearnPage = () => {
  const { userData, completeLesson } = useGamification();
  
  const handleLessonComplete = (lessonId, lessonXP) => {
    completeLesson(lessonId, lessonXP);
    alert(`Congratulations! You've earned ${lessonXP} XP!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Learn Programming
        </h2>
        <p className="mb-8 text-lg text-gray-600">
          Choose a language and start learning coding concepts with clear explanations and practice.
        </p>
        {/* We'll need to modify the Lessons component to accept completion callback */}
        <Lessons onLessonComplete={handleLessonComplete} />
      </div>
    </div>
  );
};

export default LearnPage;
