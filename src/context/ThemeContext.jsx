import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const ThemeContext = createContext();

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  const themeStyles = {
    light: {
      background: '#ffffff',
      color: '#000000',
      navBackground: '#f0f0f0',
      buttonBackground: '#007bff',
      buttonColor: '#ffffff',
      cardBackground: '#f9f9f9',
    },
    dark: {
      background: '#1a1a1a',
      color: '#ffffff',
      navBackground: '#2d2d2d',
      buttonBackground: '#0056b3',
      buttonColor: '#ffffff',
      cardBackground: '#333333',
    },
  };
  
  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    styles: themeStyles[theme],
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}