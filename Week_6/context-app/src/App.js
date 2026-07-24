import React from 'react';
import { ThemeProvider } from './Context/ThemeContext';
import ThemeSwitcher from './Components/ThemeSwitcher';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <h1>React Ex 16: Context API Global State</h1>
        <ThemeSwitcher />
      </div>
    </ThemeProvider>
  );
}

export default App;
