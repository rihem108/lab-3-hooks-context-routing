import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: '10px 20px',
        cursor: 'pointer',
        borderRadius: '5px',
        border: 'none',
        backgroundColor: isDark ? '#444' : '#ddd',
        color: isDark ? '#fff' : '#000',
        fontSize: '16px',
        transition: 'all 0.3s ease',
      }}
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

export default ThemeToggle;