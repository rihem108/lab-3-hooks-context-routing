import React from 'react';
import { Link } from 'react-router-dom';
import TitleCounter from '../components/TitleCounter/TitleCounter';
import WindowSize from '../components/WindowSize/WindowSize';
import { useTheme } from '../contexts/ThemeContext';

function Home() {
  const { styles } = useTheme();
  
  return (
    <div>
      <h1>🏠 Home Page</h1>
      <p>Welcome to the React Hooks, Context, and Routing Lab!</p>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <TitleCounter />
        <WindowSize />
      </div>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '20px', 
        backgroundColor: styles.navBackground, 
        borderRadius: '8px' 
      }}>
        <h2>Quick Navigation</h2>
        <ul>
          <li><Link to="/todos">📝 Todo App (useReducer + Context)</Link></li>
          <li><Link to="/settings">⚙️ Settings (Theme + LocalStorage)</Link></li>
          <li><Link to="/about">📚 About this Lab</Link></li>
        </ul>
      </div>
    </div>
  );
}

export default Home;