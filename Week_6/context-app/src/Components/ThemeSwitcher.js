import React, { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';

function ThemeSwitcher() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className={`card ${theme}`}>
            <h3>Current Theme: {theme.toUpperCase()}</h3>
            <p>This component consumes the global theme context without prop drilling.</p>
            <button onClick={toggleTheme}>
                Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
        </div>
    );
}

export default ThemeSwitcher;
