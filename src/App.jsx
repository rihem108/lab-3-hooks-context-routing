import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';
import Home from './pages/Home';
import About from './pages/About';
import TodoList from './pages/TodoList';
import Settings from './pages/Settings';
import PostViewer from './components/PostViewer/PostViewer';
import BrokenEffect from './exercices/BrokenEffect';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function Navigation() {
  const { styles } = useTheme();
  
  return (
    <nav className="navigation" style={{ backgroundColor: styles.navBackground }}>
      <ul className="nav-list">
        <li><Link to="/" style={{ color: styles.color }}>🏠 Home</Link></li>
        <li><Link to="/about" style={{ color: styles.color }}>📚 About</Link></li>
        <li><Link to="/todos" style={{ color: styles.color }}>📝 Todos</Link></li>
        <li><Link to="/settings" style={{ color: styles.color }}>⚙️ Settings</Link></li>
      </ul>
    </nav>
  );
}

function AppContent() {
  const { styles } = useTheme();
  
  return (
    <div className="app" style={{
      backgroundColor: styles.background,
      color: styles.color,
    }}>
      <div className="app-header">
        <h1>React Hooks, Context & Routing Lab</h1>
        <ThemeToggle />
      </div>
      
      <Navigation />
      
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/todos" element={<TodoList />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      
      <hr className="separator" />
      
      <section className="demos-section">
        <h2>📦 Component Demos</h2>
        <div className="demos-grid">
          <PostViewer />
          <BrokenEffect />
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;