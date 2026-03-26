import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GamificationProvider } from './context/GamificationContext';
import { LanguageProvider } from './context/LanguageContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GamificationProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </GamificationProvider>
  </React.StrictMode>
);
