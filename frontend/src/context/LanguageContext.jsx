import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

// Default language is English
const defaultLanguage = 'english'; // or 'hinglish'

// Hinglish translations for common phrases and explanations
const hinglishTranslations = {
  english: {
    // We'll keep English as is, so we don't need to translate
  },
  hinglish: {
    // Common UI elements
    hello: "Namaste! Main SaathiBot hoon, aapka AI coding mentor. Aapkaise madad kar sakta hoon?",
    explainLoops: "Loops kaise kaam karte hain Python mein?",
    debugCode: "Mujhe yeh code debug karne mein madad chahiye: [aapka code yahan paste karein]",
    practiceProblems: "Beginners ke liye ek practice problem generate karo",
    learnBasics: "Programming mein variables kya hote hain?",
    continueLearning: "Seekhein jari rakhein",
    practiceCode: "Code ki practice karein",
    level: "Level",
    xpPoints: "XP Points",
    streak: "Streak",
    rank: "Rank",
    learningProgress: "Learning Progress",
    lessonsCompleted: "Lessons Completed",
    recentBadgesEarned: "Recent Badges Earned",
    noBadgesYet: "Abhi tak koi badge nahi mila. Seekhte raho taaki achievements unlock kar sako!",
    recommendedNextLessons: "Recommended Next Lessons",
    keepUpGreatWork: "Keep up the great work!",
    youreOnStreak: "Aap {streak}-din ki streak par hain. Issey tootne na dein!",
    continueLearningBtn: "Seekhein Jari Rakhein",
    practiceCodeBtn: "Code Ki Practice Karein",
    areasToImprove: "Sudharne Ke Liye Kshetra",
    basedOnProgress: "Aapki progress ke basa par, aaphein yeh topics review karna chahte hain:",
    simpleExplanation: "Sadharan Samjhan",
    error: "Galati",
    output: "Nateeja",
    running: "Chal Raha Hai...",
    runCode: "Code Chalayein",
    explainLikeImTen: "Mujhe Jaise 10 Saalike Samjhao",
    startLesson: "Seekhna Shuru Karein",
    // We'll add more translations as needed in the components
  }
};

// Helper function to get translated text
export const translate = (key, language = 'english') => {
  // If language is english, return the key (assuming the key is the English text)
  if (language === 'english') {
    return key;
  }
  
  // For hinglish, try to find the translation
  const translation = hinglishTranslations.hinglish[key];
  return translation || key; // fallback to key if translation not found
};

// Language context provider
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(defaultLanguage);

  // Function to toggle language
  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'english' ? 'hinglish' : 'english'));
  };

  const contextValue = {
    language,
    setLanguage,
    toggleLanguage,
    translate
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
