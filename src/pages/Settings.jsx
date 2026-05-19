import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';

function Settings() {
  const { theme, styles, isDark } = useTheme();
  
  return (
    <div>
      <h1>⚙️ Settings</h1>
      
      <div style={{ 
        backgroundColor: styles.navBackground, 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Appearance</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p><strong>Current Theme:</strong> {theme}</p>
            <p><strong>Status:</strong> {isDark ? '🌙 Dark mode active' : '☀️ Light mode active'}</p>
          </div>
          <ThemeToggle />
        </div>
        <p style={{ marginTop: '10px', fontSize: '0.9em', opacity: 0.7 }}>
          💾 Theme preference is automatically saved to localStorage!
        </p>
      </div>
    </div>
  );
}

export default Settings;