import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';
const REMOVE_TODO = 'REMOVE_TODO';
const CLEAR_COMPLETED = 'CLEAR_COMPLETED';
const SET_FILTER = 'SET_FILTER';

function todoReducer(state, action) {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false,
            createdAt: new Date().toISOString(),
          },
        ],
      };
      
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
      
    case REMOVE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
      };
      
    case CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed),
      };
      
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };
      
    default:
      return state;
  }
}

const initialState = {
  todos: [],
  filter: 'all',
};

const TodoContext = createContext();

export function useTodo() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
}

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      const todos = JSON.parse(savedTodos);
      todos.forEach(todo => {
        dispatch({ type: ADD_TODO, payload: todo.text });
      });
    }
  }, []);
  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(state.todos));
  }, [state.todos]);
  
  const actions = {
    addTodo: (text) => dispatch({ type: ADD_TODO, payload: text }),
    toggleTodo: (id) => dispatch({ type: TOGGLE_TODO, payload: id }),
    removeTodo: (id) => dispatch({ type: REMOVE_TODO, payload: id }),
    clearCompleted: () => dispatch({ type: CLEAR_COMPLETED }),
    setFilter: (filter) => dispatch({ type: SET_FILTER, payload: filter }),
  };
  
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });
  
  const stats = {
    total: state.todos.length,
    active: state.todos.filter(t => !t.completed).length,
    completed: state.todos.filter(t => t.completed).length,
  };
  
  return (
    <TodoContext.Provider value={{
      todos: filteredTodos,
      allTodos: state.todos,
      filter: state.filter,
      stats,
      ...actions,
    }}>
      {children}
    </TodoContext.Provider>
  );
}