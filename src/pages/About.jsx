import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

function About() {
  const { styles } = useTheme();
  
  return (
    <div>
      <h1>📚 About This Lab</h1>
      
      <div style={{ 
        backgroundColor: styles.navBackground, 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Topics Covered:</h2>
        <ul>
          <li>✅ useState - Component state management</li>
          <li>✅ useEffect - Side effects, data fetching, cleanup</li>
          <li>✅ useContext - Global state without prop drilling</li>
          <li>✅ Custom Hooks - Reusable logic</li>
          <li>✅ useReducer - Complex state management</li>
          <li>✅ React Router - Multi-page navigation</li>
        </ul>
      </div>
    </div>
  );
}

export default About;