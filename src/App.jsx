import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    const savedTheme = localStorage.getItem('todoTheme');
    
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    if (savedTheme === 'dark') {
      setIsDarkTheme(true);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('todoTheme', isDarkTheme ? 'dark' : 'light');
    document.body.className = isDarkTheme ? 'dark' : 'light';
  }, [isDarkTheme]);

  const addTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, { 
        id: Date.now(), 
        text: inputValue.trim(), 
        completed: false 
      }]);
      setInputValue('');
    }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <div className="app-container">
      <button onClick={toggleTheme} className="theme-toggle" aria-label="Переключить тему">
        {isDarkTheme ? '☀️' : '🌙'}
      </button>

      <h1>Мои задачи</h1>

      <div className="input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Что нужно сделать?"
        />
        <button onClick={addTask} className="add-button">
          Добавить
        </button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="empty-state">
            {isDarkTheme ? 'Список пуст...' : 'Список пуст. Добавьте задачу!'}
          </li>
        ) : (
          tasks.map(task => (
            <li key={task.id} className="task-item">
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  style={{ transform: 'scale(1.3)', cursor: 'pointer' }}
                />
                <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.text}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="delete-button">
                Удалить
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;