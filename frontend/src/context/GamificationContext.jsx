import React, { createContext, useContext, useState, useEffect } from 'react';

const GamificationContext = createContext();

// Default user data
const defaultUserData = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActive: null,
  completedLessons: [],
  badges: [],
  totalLessons: 0
};

// Gamification provider component
export const GamificationProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => {
    // Try to load from localStorage
    const savedData = localStorage.getItem('codesaathi-user-data');
    return savedData ? JSON.parse(savedData) : defaultUserData;
  });

  // Save to localStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('codesaathi-user-data', JSON.stringify(userData));
  }, [userData]);

  // Add XP and check for level up
  const addXP = (amount) => {
    setUserData(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 1000) + 1; // Level up every 1000 XP
      
      // Check for new badges
      let newBadges = [...prev.badges];
      if (newXP >= 100 && !prev.badges.includes('beginner')) {
        newBadges = [...newBadges, 'beginner'];
      }
      if (newXP >= 1000 && !prev.badges.includes('intermediate')) {
        newBadges = [...newBadges, 'intermediate'];
      }
      if (newXP >= 5000 && !prev.badges.includes('advanced')) {
        newBadges = [...newBadges, 'advanced'];
      }
      
      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        badges: newBadges
      };
    });
  };

  // Update streak
  const updateStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = userData.lastActive ? new Date(userData.lastActive).toISOString().split('T')[0] : null;
    
    let newStreak = userData.streak;
    
    if (lastActive) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (lastActive === yesterday) {
        // Consecutive day
        newStreak += 1;
      } else if (lastActive !== today) {
        // Missed a day
        newStreak = 1;
      }
      // If lastActive === today, streak stays the same
    } else {
      // First day
      newStreak = 1;
    }
    
    // Check for streak badges
    let newBadges = [...userData.badges];
    if (newStreak >= 7 && !userData.badges.includes('week-warrior')) {
      newBadges = [...newBadges, 'week-warrior'];
    }
    if (newStreak >= 30 && !userData.badges.includes('monthly-master')) {
      newBadges = [...newBadges, 'monthly-master'];
    }
    
    setUserData(prev => ({
      ...prev,
      streak: newStreak,
      lastActive: new Date().toISOString(),
      badges: newBadges
    }));
  };

  // Complete a lesson
  const completeLesson = (lessonId, lessonXP) => {
    setUserData(prev => {
      // Avoid double counting
      if (prev.completedLessons.includes(lessonId)) {
        return prev;
      }
      
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId]
      };
    }, () => {
      // Add XP after state update
      addXP(lessonXP);
      updateStreak();
    });
  };

  // Reset streak (for testing)
  const resetStreak = () => {
    setUserData(prev => ({
      ...prev,
      streak: 0
    }));
  };

  const contextValue = {
    userData,
    addXP,
    updateStreak,
    completeLesson,
    resetStreak
  };

  return (
    <GamificationContext.Provider value={contextValue}>
      {children}
    </GamificationContext.Provider>
  );
};

// Custom hook to use gamification context
export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
};
