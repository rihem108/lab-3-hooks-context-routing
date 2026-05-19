import React, { useState } from 'react';
import { useTodo } from '../contexts/TodoContext';
import { useTheme } from '../contexts/ThemeContext';

function TodoList() {
  const [inputText, setInputText] = useState('');
  const { todos, addTodo, toggleTodo, removeTodo, clearCompleted, setFilter, filter, stats } = useTodo();
  const { styles } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      addTodo(inputText.trim());
      setInputText('');
    }
  };

  const filters = ['all', 'active', 'completed'];

  return (
    <div>
      <h1>📝 Todo App</h1>
      <p>Using useReducer + Context API</p>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new todo..."
          style={{
            padding: '10px',
            width: '300px',
            marginRight: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: styles.buttonBackground,
            color: styles.buttonColor,
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Add Todo
        </button>
      </form>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <span>📊 Total: {stats.total}</span>
        <span>✅ Completed: {stats.completed}</span>
        <span>⏳ Active: {stats.active}</span>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '5px 15px',
              marginRight: '10px',
              backgroundColor: filter === f ? styles.buttonBackground : '#ccc',
              color: filter === f ? styles.buttonColor : '#000',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        {stats.completed > 0 && (
          <button
            onClick={clearCompleted}
            style={{
              padding: '5px 15px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Clear Completed
          </button>
        )}
      </div>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              padding: '10px',
              marginBottom: '10px',
              backgroundColor: styles.cardBackground,
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                opacity: todo.completed ? 0.7 : 1,
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => removeTodo(todo.id)}
              style={{
                padding: '5px 10px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888' }}>
          No todos yet. Add one above!
        </p>
      )}
    </div>
  );
}

export default TodoList;